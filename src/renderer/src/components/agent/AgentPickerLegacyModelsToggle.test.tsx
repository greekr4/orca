// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AgentLaunchSetupPanel } from './AgentLaunchSetupPanel'
import type {
  AgentPickerDraft,
  AgentPickerEntry
} from '../../../../shared/agent-launch/picker/agent-launch-picker'

afterEach(cleanup)

const model = (id: string) => ({ id, label: id, isDefault: false, efforts: [] })
const ENTRY: AgentPickerEntry = {
  agent: 'codex',
  label: 'Codex',
  rows: [{ kind: 'cli', agent: 'codex', chat: true }],
  surfaces: ['chat', 'terminal'],
  defaultSurface: 'chat',
  terminal: {},
  structured: {},
  catalog: { origin: 'probe', fetchedAt: 1, models: [model('gpt-6.1-sol'), model('gpt-6-sol')] },
  catalogRead: 'settled',
  ownerKey: 'legacy-toggle'
}
const DRAFT: AgentPickerDraft = {
  agent: 'codex',
  surface: 'chat',
  choices: { model: 'gpt-6.1-sol' }
}

// The chat's switcher disables the panel while a model write is in flight.
it('expands More models while the panel takes no picks', () => {
  render(
    <TooltipProvider>
      <AgentLaunchSetupPanel
        entry={ENTRY}
        draft={DRAFT}
        getDraft={() => DRAFT}
        disabled
        onDraftChange={() => {}}
        onUse={() => {}}
      />
    </TooltipProvider>
  )
  expect(screen.queryByRole('option', { name: 'gpt-6-sol' })).toBeNull()

  fireEvent.click(screen.getByRole('option', { name: 'More models (1)' }))

  expect(screen.getByRole('option', { name: 'gpt-6-sol' })).toBeTruthy()
})
