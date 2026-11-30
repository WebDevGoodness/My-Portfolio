import { FaMapMarkerAlt, FaGraduationCap, FaBriefcase, FaHourglassHalf } from 'react-icons/fa';

const About = () => {
    return (
        <section id="about" className="py-20 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100">
            <div className="container mx-auto max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content - Text */}
                    <div className="order-1 lg:order-1 space-y-8 p-6 bg-gray-800 rounded-xl shadow-2xl">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                                About Me
                            </h2>
                            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full mb-6"></div>
                        </div>

                        <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
                            <p>
                                <span className="text-teal-300 font-semibold">Hello there!</span> I'm a
                                <span className="text-blue-300 font-semibold"> Full-Stack Developer</span> with over
                                <span className="text-teal-300 font-semibold"> 3 years of professional experience</span>
                                building responsive, user-friendly, and functional web applications. I work with
                                modern frontend technologies and backend tools to transform ideas into practical
                                digital solutions, with a focus on clean code, usability, and maintainability.
                            </p>
                            <p>
                                My development experience spans both frontend and backend technologies,
                                including <span className="text-blue-300 font-semibold">React, JavaScript,
                                Node.js, Express.js, and MongoDB</span>. I enjoy building complete web
                                applications, integrating REST APIs, managing data, and implementing
                                authentication. I'm also committed to writing clean, maintainable code
                                and continuously improving my problem-solving skills.practices.
                            </p>
                            <p>
                                Beyond writing code, I value collaboration, continuous learning, and
                                effective problem-solving. I enjoy working with others, taking on
                                technical challenges, and turning feedback into better solutions.
                                My goal is to build reliable applications that solve real-world
                                problems and deliver meaningful user experiences.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
                            <div className="flex items-center space-x-4">
                                <FaMapMarkerAlt className="text-teal-400 text-3xl" />
                                <div>
                                    <h3 className="mb-1 font-bold text-teal-300">Location</h3>
                                    <p className="text-gray-400">Ogbomoso, Oyo State</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <FaHourglassHalf className="text-blue-400 text-3xl" />
                                <div>
                                    <h3 className="mb-1 font-bold text-blue-300">Experience</h3>
                                    <p className="text-gray-400">3+ Years Professional Experience</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <FaGraduationCap className="text-teal-400 text-3xl" />
                                <div>
                                    <h3 className="mb-1 font-bold text-teal-300">Education</h3>
                                    <p className="text-gray-400">B.Tech. in Computer Science</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <FaBriefcase className="text-blue-400 text-3xl" />
                                <div>
                                    <h3 className="mb-1 font-bold text-blue-300">Availability</h3>
                                    <p className="text-gray-400">Open to opportunities</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Image */}
                    <div className="order-2 lg:order-2">
                        <div className="relative group cursor-pointer">
                            <img
                                src={`${process.env.PUBLIC_URL}/about.webp`}
                                alt="Goodness Babasola, Full-Stack Developer"
                                className="rounded-3xl w-full h-[500px] object-cover object-center shadow-2xl transition-transform duration-700 group-hover:scale-105 group-hover:rotate-3"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/30 via-blue-500/30 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-600 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-pulse"></div>
                            <div className="absolute -top-4 -right-4 w-40 h-40 bg-blue-600 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;