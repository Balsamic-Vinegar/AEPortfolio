import projects from '@/data/projects.json'
import Image from 'next/image'

export default function WorkDisplay() {
    return (
        <>
            <div className="flex gap-2 justify-center flex-wrap">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="
                        max-w-72
                        w-1/3
                        sm:w-1/4
                        h-96
                        relative
                      "
                    >
                        <Image
                            src={"/" + project.image}
                            alt={project.title}
                            fill
                            style={{ objectFit: "cover" }}
                        />
                    </div>
                ))}
            </div>
        </>
    )
}