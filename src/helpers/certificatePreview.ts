// /courses/GIT.pdf -> /courses/previews/GIT.webp
export const certificatePreview = (file: string) => file.replace('/courses/', '/courses/previews/').replace('.pdf', '.webp')
