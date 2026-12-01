import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { call, unique } from '../support/app';

describe('contact', () => {
  it('creates a contact message', async () => {
    const reply = await call('POST', '/api/contact', {
      name: unique('user'),
      email: unique('mail') + '@test.com',
      message: 'Hello from tests',
    });
    assert.equal(reply.status, 201);
    assert.equal(reply.body.success, true);
    assert.ok(reply.body.contact);
    assert.equal(typeof reply.body.contact.name, 'string');
  });

  it('rejects missing fields', async () => {
    const reply = await call('POST', '/api/contact', { name: 'only name' });
    assert.equal(reply.status, 400);
  });

  it('rejects empty strings', async () => {
    const reply = await call('POST', '/api/contact', {
      name: '   ',
      email: '',
      message: '',
    });
    assert.equal(reply.status, 400);
  });
});
