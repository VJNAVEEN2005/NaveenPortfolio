import React from 'react'
import DocViewer, {DocViewerRenderers} from '@cyntler/react-doc-viewer'
import { u } from 'framer-motion/client'
import { NaveenResume } from '../assets/Resume/data'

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
    <div className='md:mx-24 md:my-32 mx-2 my-5'>
        <div className='flex justify-end mb-4'>
            <a
                href={NaveenResume}
                download="Naveen_VJ_Resume.pdf"
                className='bg-[#FF7F50] hover:bg-[#ff6250] text-white font-bold rounded-xl px-4 py-2 transition-all'
            >
                Download CV
            </a>
        </div>
        <DocViewer documents={pdf} renderers={DocViewerRenderers} />
    </div>
  )
}

export default Resume
