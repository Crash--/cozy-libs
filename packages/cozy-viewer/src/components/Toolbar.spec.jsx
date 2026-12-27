import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import React from 'react'

import DemoProvider from '../providers/DemoProvider'
import ShareModalProvider from '../providers/ShareModalProvider'
import ViewerProvider from '../providers/ViewerProvider'
import Toolbar from './Toolbar'
import ViewerByFile from './ViewerByFile'
import ViewerControls from './ViewerControls'

const mockIsOwner = jest.fn()

jest.mock('../ViewersByFile/AudioViewer', () => () => <div>AudioViewer</div>)
jest.mock('cozy-sharing', () => ({
  ...jest.requireActual('cozy-sharing'),
  ShareButton: () => <button>ShareButton</button>,
  useSharingContext: () => ({ isOwner: mockIsOwner })
}))

describe('Toolbar', () => {
  const file = {
    _id: 'audio',
    class: 'audio',
    mime: 'audio/mp3',
    name: 'sample.mp3'
  }

  const setup = ({ children } = {}) => {
    render(
      <DemoProvider withContainer file={file}>
        <ShareModalProvider>
          <ViewerControls
            onClose={() => {}}
            hasPrevious={false}
            hasNext={false}
            onPrevious={() => {}}
            onNext={() => {}}
            toolbarProps={{
              showToolbar: true,
              showClose: false,
              showFilePath: false,
              toolbarRef: undefined
            }}
            showNavigation={false}
          >
            {children}
            <ViewerByFile file={file} onClose={() => {}} />
          </ViewerControls>
        </ShareModalProvider>
      </DemoProvider>
    )
  }

  const setupAsRecipient = componentsProps => {
    mockIsOwner.mockReturnValue(false)
    render(
      <DemoProvider>
        <ViewerProvider file={file} componentsProps={componentsProps}>
          <ShareModalProvider>
            <Toolbar onMouseEnter={() => {}} onMouseLeave={() => {}} />
          </ShareModalProvider>
        </ViewerProvider>
      </DemoProvider>
    )
  }

  beforeEach(() => {
    mockIsOwner.mockReturnValue(true)
  })

  it('ignores children that are not elements, as a conditional render leaves', () => {
    setup({ children: [0, 'text'] })

    expect(screen.getByRole('heading')).toBeInTheDocument()
  })

  it('offers a recipient the share button', () => {
    setupAsRecipient()

    expect(
      screen.getByRole('button', { name: 'ShareButton' })
    ).toBeInTheDocument()
  })

  it('hides the share button when the panel props disable sharing', () => {
    setupAsRecipient({ panel: { sharing: { disabled: true } } })

    expect(screen.getByRole('heading')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'ShareButton' })
    ).not.toBeInTheDocument()
  })
})
