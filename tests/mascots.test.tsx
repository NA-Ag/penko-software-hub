// @vitest-environment jsdom
import React from 'react';
import {afterEach, expect, it, vi} from 'vitest';
import {act, cleanup, render} from '@testing-library/react';
import {PenkoIcon} from '../components/PenkoIcon';

afterEach(()=>{cleanup();vi.useRealTimers();});

it.each(['private','reader'])('%s glasses follow the moving eyes and leave the beak visible', type=>{
  vi.useFakeTimers();
  const {container,rerender}=render(<PenkoIcon type={type} pose="walk"/>);
  function check(dx:number,dy:number){
    expect(container.querySelector('g')?.getAttribute('transform')).toBe(`translate(${dx} ${dy})`);
    const beak=container.querySelector(`rect[fill="#f97316"][y="${6+dy}"]`);
    expect(beak?.getAttribute('x')).toBe(String(6+dx));
    expect(beak?.getAttribute('width')).toBe('4');
  }
  for(const offset of [-1,0,1,0]){
    check(offset,0);
    act(()=>{vi.advanceTimersByTime(500);});
  }
  rerender(<PenkoIcon type={type} pose="jump"/>);
  for(const height of [2,-1,2]){
    check(0,height);
    act(()=>{vi.advanceTimersByTime(500);});
  }
});

it('keeps the knight’s blade outside both eyes',()=>{
  const {container}=render(<PenkoIcon type="adventure"/>);
  expect(container.querySelector('rect[fill="#9ca3af"][y="4"]')?.getAttribute('x')).toBe('13');
  expect(container.querySelectorAll('rect[fill="#fff"][y="4"]')).toHaveLength(2);
});
