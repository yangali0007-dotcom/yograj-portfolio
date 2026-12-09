import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../data/projects';
import {
  filterProjects,
  getProjectCategories,
  getStatusLabel,
  hasValidExternalUrl,
} from './projects';

test('centralized projects.js includes all 5 initial projects with required fields', () => {
  assert.equal(projects.length, 5);
  const titles = projects.map((p) => p.title);
  assert.deepEqual(titles, [
    'PocketPilot',
    'StudyPilot AI',
    'Routiva',
    'Local Shop Management System',
    'PixoraAI',
  ]);

  for (const project of projects) {
    assert.ok(project.id);
    assert.ok(project.title);
    assert.ok(project.description);
    assert.ok(project.category);
    assert.ok(Array.isArray(project.technologies) && project.technologies.length > 0);
    assert.ok(['Completed', 'In Progress', 'Concept'].includes(project.status));
    assert.equal(typeof project.featured, 'boolean');
    // Ensure no fabricated URLs were invented for placeholder entries
    assert.equal(project.liveUrl, '');
    assert.equal(project.githubUrl, '');
  }
});

test('getProjectCategories returns All followed by unique categories', () => {
  const categories = getProjectCategories(projects);
  assert.equal(categories[0], 'All');
  assert.equal(new Set(categories).size, categories.length);
  assert.ok(categories.includes('AI & Data'));
  assert.ok(categories.includes('Fintech & Web'));
});

test('filterProjects filters by category and places featured projects first', () => {
  const all = filterProjects(projects, 'All');
  assert.equal(all.length, 5);
  assert.equal(all[0].featured, true);

  const aiProjects = filterProjects(projects, 'AI & Data');
  assert.equal(aiProjects.length, 1);
  assert.equal(aiProjects[0].id, 'studypilot-ai');

  const empty = filterProjects(projects, 'Nonexistent Category');
  assert.equal(empty.length, 0);
});

test('hasValidExternalUrl accepts http/https URLs and rejects empty or invalid strings', () => {
  assert.equal(hasValidExternalUrl('https://github.com/example/repo'), true);
  assert.equal(hasValidExternalUrl('http://example.com'), true);
  assert.equal(hasValidExternalUrl(''), false);
  assert.equal(hasValidExternalUrl('   '), false);
  assert.equal(hasValidExternalUrl('javascript:alert(1)'), false);
  assert.equal(hasValidExternalUrl('not-a-url'), false);
});

test('getStatusLabel returns explicit text labels for each status', () => {
  assert.equal(getStatusLabel('Completed').label, 'Completed');
  assert.equal(getStatusLabel('In Progress').label, 'In Progress');
  assert.equal(getStatusLabel('Concept').label, 'Concept');
});
