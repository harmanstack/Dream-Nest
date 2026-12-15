import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createProject,
  deleteProjects,
  readProject,
  readProjects,
  saveProjectPlan,
} from './projectStore';

const STORAGE_KEY = 'dreamnest-projects';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('project storage', () => {
  it('returns an empty array when storage is empty', () => {
    expect(readProjects()).toEqual([]);
  });

  it('creates and stores a trimmed project', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-15T10:30:00.000Z'));

    const project = createProject('  New Home  ');

    expect(project).toMatchObject({
      name: 'New Home',
      createdAt: '2026-01-15T10:30:00.000Z',
      updatedAt: '2026-01-15T10:30:00.000Z',
    });
    expect(project.id).toEqual(expect.any(String));
    expect(readProjects()).toEqual([project]);

    vi.useRealTimers();
  });

  it('reads all projects and a project with an existing ID', () => {
    const project = {
      id: 'project-1',
      name: 'Living Room',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([project]));

    expect(readProjects()).toEqual([project]);
    expect(readProject('project-1')).toEqual(project);
  });

  it('saves plan elements and updates the project timestamp', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-20T12:00:00.000Z'));
    const project = {
      id: 'project-1',
      name: 'Living Room',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([project]));

    saveProjectPlan('project-1', [{ id: 'sofa-1', type: 'sofa', x: 20 }]);

    expect(readProject('project-1')).toEqual({
      ...project,
      elements: [{ id: 'sofa-1', type: 'sofa', x: 20 }],
      updatedAt: '2026-02-20T12:00:00.000Z',
    });

    vi.useRealTimers();
  });

  it('deletes only projects whose IDs are selected', () => {
    const projects = [
      {
        id: 'project-1',
        name: 'One',
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
      {
        id: 'project-2',
        name: 'Two',
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));

    deleteProjects(['project-1', 'missing-project']);

    expect(readProjects().map((project) => project.id)).toEqual(['project-2']);
  });

  it('throws a readable error for corrupted JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json');

    expect(() => readProjects()).toThrow(
      'Your saved projects could not be read.'
    );
  });

  it('throws a readable error for invalid stored project data', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ id: 'project-1', name: 'Missing dates' }])
    );

    expect(() => readProjects()).toThrow(
      'Your saved projects have an invalid format.'
    );
  });

  it('throws a readable error when reading a missing project ID', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));

    expect(() => readProject('missing-project')).toThrow(
      'This project could not be found.'
    );
  });

  it('throws a readable error when saving to a missing project ID', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));

    expect(() => saveProjectPlan('missing-project', [])).toThrow(
      'This project no longer exists.'
    );
  });
});
