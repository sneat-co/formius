import { formiusRoutes } from './formius-routing';

describe('formiusRoutes', () => {
  it('exposes the lists overview route', () => {
    expect(formiusRoutes.some((r) => r.path === 'lists')).toBe(true);
  });

  it('exposes the list detail route with listType + listID params', () => {
    expect(
      formiusRoutes.some((r) => r.path === 'list/:listType/:listID'),
    ).toBe(true);
  });

  it('lazy-loads every route via loadComponent', () => {
    for (const route of formiusRoutes) {
      expect(typeof route.loadComponent).toBe('function');
    }
  });
});
