import React from 'react'
import DocViewer, {DocViewerRenderers} from '@cyntler/react-doc-viewer'
import { NaveenResume } from '../assets/Resume/data'
import { SectionTitle } from '../components/ui/Sketch'

const Resume = () => {

    const pdf = [
        {
            uri: NaveenResume,
            page: 1,
            fileType: 'pdf',
            fileName: 'Naveen VJ Resume'
        }
    ]

  return (
    <section className='relative z-10 mx-auto max-w-5xl px-4 pb-20 pt-28'>
        <div className='flex flex-wrap items-end justify-between gap-6'>
            <SectionTitle note='the one-page version'>Resume</SectionTitle>
            <a
                href={NaveenResume}
                download="Naveen_VJ_Resume.pdf"
                className='rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-terra'
            >
                Download CV ↓
            </a>
        </div>
        <div className='mt-10 bg-white p-2 shadow-[0_12px_30px_rgba(42,39,35,0.12)]'>
            <DocViewer documents={pdf} renderers={DocViewerRenderers} config={{ header: { disableHeader: true } }} />
        </div>
    </section>
  )
}

export default Resume
