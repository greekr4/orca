// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import type { SessionOptionSelectChoice } from '../../../../../../../shared/native-chat/input/native-chat-session-options'
import { NativeChatModelCombobox } from './NativeChatModelCombobox'

afterEach(cleanup)

const CHOICES: SessionOptionSelectChoice[] = [
  { value: 'claude-opus-5-5', label: 'Opus 5.5' },
  { value: 'claude-fable-5-2', label: 'Fable 5.2' },
  { value: 'claude-fable-5-2[1m]', label: 'Fable', legacy: true }
]

it('expands More models while a model write is still pending', () => {
  render(
    <NativeChatModelCombobox
      choices={CHOICES}
      currentValue="claude-fable-5-2"
      readOnly={false}
      readOnlyReason={null}
      busy
      onSelect={() => {}}
    />
  )
  const toggle = screen.getByRole('option', { name: 'More models (1)' })
  // The busy group swallows pointer input, so the toggle must sit outside it; model rows stay inside.
  expect(toggle.closest('[data-busy="true"]')).toBeNull()
  expect(
    screen.getByRole('option', { name: 'Opus 5.5' }).closest('[data-busy="true"]')
  ).not.toBeNull()

  fireEvent.click(toggle)

  expect(screen.getByRole('option', { name: 'Fable' })).toBeTruthy()
  expect(screen.getByRole('option', { name: 'Fewer models' }).getAttribute('aria-expanded')).toBe(
    'true'
  )
})
