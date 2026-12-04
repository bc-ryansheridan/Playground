import { useMemo } from 'react'
import { buildDoc, type Variant } from './buildDoc'
import './FooterPrototype.css'

function FooterPrototype({ variant }: { variant: Variant }) {
  const doc = useMemo(() => buildDoc(variant), [variant])

  return (
    <div className="fp">
      <iframe className="fp-frame" title={`Footer prototype ${variant}`} srcDoc={doc} />
    </div>
  )
}

export default FooterPrototype
