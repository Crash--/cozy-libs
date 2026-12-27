import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import React from 'react'

import flag from 'cozy-flags'

import ViewerProvider from '../providers/ViewerProvider'
import BottomSheetContent from './BottomSheetContent'

jest.mock('cozy-client', () => ({
  ...jest.requireActual('cozy-client'),
  useClient: () => ({ options: { uri: 'http://alice.example.com' } }),
  useQuery: () => ({ data: null, fetchStatus: 'loaded' })
}))
jest.mock('cozy-sharing', () => ({
  LinkRecipientLite: () => null,
  MemberRecipientLite: () => null,
  OwnerRecipientDefaultLite: () => null,
  useSharingContext: () => ({
    allLoaded: true,
    getDocumentPermissions: () => [],
    getSharingLink: () => null,
    getRecipients: () => [],
    isOwner: () => true
  })
}))
jest.mock('../providers/ShareModalProvider', () => ({
  useShareModal: () => ({ setShowShareModal: jest.fn() })
}))
jest.mock('../hoc/withViewerLocales', () => ({
  withViewerLocales: Component => props => (
    <Component {...props} t={key => key} />
  )
}))
jest.mock('../Panel/Qualification', () => () => null)
jest.mock('../Panel/Summary', () => () => null)
jest.mock('../Panel/Informations', () => () => <div>InformationsBlock</div>)

const setup = (componentsProps, file = { _id: 'file-id' }) =>
  render(
    <ViewerProvider file={file} componentsProps={componentsProps}>
      <BottomSheetContent />
    </ViewerProvider>
  )

describe('BottomSheetContent', () => {
  beforeEach(() => {
    flag.mockReturnValue(true)
  })

  it('shows the sharing block and its button by default', () => {
    setup()

    expect(screen.getByText('Viewer.panel.sharing')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Viewer.panel.manage_access' })
    ).toBeInTheDocument()
  })

  it('hides them when the panel props disable sharing', () => {
    setup({ panel: { sharing: { disabled: true } } })

    expect(screen.getByText('InformationsBlock')).toBeInTheDocument()
    expect(screen.queryByText('Viewer.panel.sharing')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Viewer.panel.manage_access' })
    ).not.toBeInTheDocument()
  })

  it('shows the antivirus status of a scanned file', () => {
    setup(undefined, { _id: 'file-id', antivirus_scan: { status: 'clean' } })

    expect(
      screen.getByText('Viewer.panel.antivirus.scanned')
    ).toBeInTheDocument()
  })
})
