import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import React from 'react'

import ViewerProvider from '../providers/ViewerProvider'
import SharingButton from './SharingButton'

jest.mock('cozy-sharing', () => ({
  ShareButton: () => <button>ShareButton</button>
}))
jest.mock('../providers/ShareModalProvider', () => ({
  useShareModal: () => ({ setShowShareModal: jest.fn() })
}))

const setup = ({ variant, componentsProps } = {}) =>
  render(
    <ViewerProvider file={{ id: 'file-id' }} componentsProps={componentsProps}>
      <SharingButton file={{ id: 'file-id' }} variant={variant} />
    </ViewerProvider>
  )

describe('SharingButton', () => {
  it.each([undefined, 'iconButton'])(
    'renders a button, variant %s',
    variant => {
      setup({ variant })

      expect(screen.getByRole('button')).toBeInTheDocument()
    }
  )

  it.each([undefined, 'iconButton'])(
    'renders nothing when the panel props disable sharing, variant %s',
    variant => {
      setup({
        variant,
        componentsProps: { panel: { sharing: { disabled: true } } }
      })

      expect(screen.queryByRole('button')).not.toBeInTheDocument()
    }
  )
})
