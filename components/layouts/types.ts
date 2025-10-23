export interface LayoutProps {
  isModalOpen: boolean
  setIsModalOpen: (open: boolean) => void
  zoom: number
  onZoomChange: (zoom: number) => void
  onZoomIn: () => void
  onZoomOut: () => void
}
