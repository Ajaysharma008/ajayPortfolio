import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Code2, Database, Cpu } from "lucide-react";

export default function About() {

const code = `import java.util.*;
import java.util.stream.*;

class DataScience {

    public static void main(String[] args){

        List<Integer> data =
            Arrays.asList(10,20,30,40,50,60);

        double avg =
            data.stream()
                .mapToInt(i -> i)
                .average()
                .orElse(0);

        System.out.println("Average = " + avg);

    }

}

// preprocessing data
// feature engineering
// model training
// evaluation
// prediction
// optimization
`;


const [displayed, setDisplayed] = useState("");
const index = useRef(0);
const deleting = useRef(false);
const containerRef = useRef(null);


/* typing animation */
useEffect(() => {

const interval = setInterval(() => {

if (!deleting.current) {

setDisplayed(code.substring(0, index.current));
index.current++;

if (index.current > code.length) {
deleting.current = true;
}

}

else {

setDisplayed(code.substring(0, index.current));
index.current--;

if (index.current === 0) {
deleting.current = false;
}

}


/* auto scroll */
if (containerRef.current) {

containerRef.current.scrollTop =
containerRef.current.scrollHeight;

}

}, 20);

return () => clearInterval(interval);

}, []);



/* syntax highlight */
const highlight = (txt) => {

return txt

.replace(/(import|class|public|static|void|double)/g,
"<span style='color:#c792ea'>$1</span>")

.replace(/(List|Arrays|DataScience)/g,
"<span style='color:#82aaff'>$1</span>")

.replace(/(\".*?\")/g,
"<span style='color:#ce9178'>$1</span>")

.replace(/(\/\/.*)/g,
"<span style='color:#6a9955'>$1</span>");

};



return (

<section id ="about" className="py-24 bg-[#020617] text-white">

<div className="max-w-7xl mx-auto px-6">


{/* heading animation */}
<motion.h2

initial={{ opacity: 0, y: 40 }}

whileInView={{ opacity: 1, y: 0 }}

transition={{ duration: 0.7 }}

viewport={{ once: true }}

className="text-4xl font-bold text-center mb-16"

>

About <span className="text-sky-400">Me</span>

</motion.h2>



<div className="grid md:grid-cols-2 gap-12 items-center">


{/* coding screen animation */}
<motion.div

initial={{ opacity: 0, x: -80 }}

whileInView={{ opacity: 1, x: 0 }}

transition={{ duration: 0.8 }}

viewport={{ once: true }}

className="flex justify-center"

>

<div className="w-[600px] h-[400px] bg-black rounded-xl border border-[#1e293b] shadow-2xl overflow-hidden">


{/* window header */}
<div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e293b]">

<div className="w-3 h-3 bg-red-500 rounded-full"></div>

<div className="w-3 h-3 bg-yellow-400 rounded-full"></div>

<div className="w-3 h-3 bg-green-500 rounded-full"></div>

<span className="ml-3 text-xs text-gray-400">

LiveCode.java

</span>

</div>



{/* code area */}
<div

ref={containerRef}

className="h-[350px] overflow-y-auto scrollbar-hide px-4 py-3 font-mono text-sm leading-6"

>

<pre

dangerouslySetInnerHTML={{
__html: highlight(displayed)
}}

/>


<span className="text-white animate-pulse">|</span>


</div>

</div>

</motion.div>



{/* text animation */}
<motion.div

initial={{ opacity: 0, x: 80 }}

whileInView={{ opacity: 1, x: 0 }}

transition={{ duration: 0.8 }}

viewport={{ once: true }}

className="space-y-6"

>

<p className="text-gray-300">

I am a Data Science student skilled in Machine Learning, Data Analysis, and Software Development.

I enjoy transforming raw data into meaningful insights and building intelligent applications.

</p>


<p className="text-gray-300">

Along with Data Science, I also have knowledge of Full Stack Development which helps me create complete AI powered solutions.

My goal is to become an AI Engineer and build impactful real-world projects.

</p>



<div className="grid grid-cols-3 gap-4">


<div className="bg-[#0f172a] p-4 rounded-lg text-center">

<Code2 className="mx-auto text-blue-400"/>

<p className="mt-2 text-sm">

Development

</p>

</div>


<div className="bg-[#0f172a] p-4 rounded-lg text-center">

<Database className="mx-auto text-green-400"/>

<p className="mt-2 text-sm">

Data Science

</p>

</div>


<div className="bg-[#0f172a] p-4 rounded-lg text-center">

<Cpu className="mx-auto text-purple-400"/>

<p className="mt-2 text-sm">

Machine Learning

</p>

</div>


</div>


</motion.div>



</div>

</div>

</section>

);

}