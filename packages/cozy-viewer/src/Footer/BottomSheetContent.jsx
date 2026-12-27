import React from 'react'

import { BottomSheetItem } from 'cozy-ui/transpiled/react/BottomSheet'
import { useI18n } from 'twake-i18n'

import getPanelBlocks, { getPanelBlocksSpecs } from '../Panel/getPanelBlocks'
import { useViewer } from '../providers/ViewerProvider'

const BottomSheetContent = () => {
  const { file, isPublic, isReadOnly, componentsProps } = useViewer()
  const { t } = useI18n()

  const panelBlocks = getPanelBlocks({
    panelBlocksSpecs: getPanelBlocksSpecs(isPublic, componentsProps?.panel),
    file,
    t
  })

  return panelBlocks.map((PanelBlock, index) => (
    <BottomSheetItem
      key={index}
      disableGutters
      disableElevation={index === panelBlocks.length - 1}
    >
      <PanelBlock file={file} isPublic={isPublic} isReadOnly={isReadOnly} />
    </BottomSheetItem>
  ))
}

export default BottomSheetContent
