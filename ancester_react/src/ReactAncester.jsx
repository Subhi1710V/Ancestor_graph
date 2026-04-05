// import React, { useRef, useEffect } from "react";
// import * as d3 from "d3";

// const data = {
//   name: "You",
//   children: [
//     {
//       name: "Father",
//       children: [
//         { name: "Grandfather" },
//         { name: "Grandmother" }
//       ]
//     },
//     {
//       name: "Mother",
//       children: [
//         { name: "Grandfather" },
//         { name: "Grandmother" }
//       ]
//     }
//   ]
// };

// function FamilyTree() {
//   const ref = useRef();

//   useEffect(() => {
//     const width = 600;
//     const height = 400;

//     const svg = d3.select(ref.current)
//       .append("svg")
//       .attr("width", width)
//       .attr("height", height);

//     const root = d3.hierarchy(data);
//     const treeLayout = d3.tree().size([width, height - 100]);
//     treeLayout(root);

//     svg.selectAll("line")
//       .data(root.links())
//       .enter()
//       .append("line")
//       .attr("x1", d => d.source.x)
//       .attr("y1", d => d.source.y)
//       .attr("x2", d => d.target.x)
//       .attr("y2", d => d.target.y)
//       .attr("stroke", "black");

//     svg.selectAll("circle")
//       .data(root.descendants())
//       .enter()
//       .append("circle")
//       .attr("cx", d => d.x)
//       .attr("cy", d => d.y)
//       .attr("r", 10)
//       .attr("fill", "blue");

//     svg.selectAll("text")
//       .data(root.descendants())
//       .enter()
//       .append("text")
//       .attr("x", d => d.x + 12)
//       .attr("y", d => d.y)
//       .text(d => d.data.name);

//   }, []);

//   return <div ref={ref}></div>;
// }

// export default FamilyTree;
import React from "react";
import './AncesterStyles/Ancester.css';

const family = [
  {
    generation: "Great Grandparents",
    members: ["Somasundhram Pillai", "Gomathi"]
  },
  {
    generation: "Grandparents",
    members: ["Boothalingam", "Saraswathi"]
  },
  {
    generation: "Parents",
    members: ["Vasudevan", "Devi"]
  },
  {
    generation: "Children",
    members: ["Subhiksha", "Laxman"]
  }
];

function ReactAncestor() {
  return (
    <div style={{ backgroundColor: "skyblue", height: "100vh" }}>
      <div style={{ textAlign: "center",padding:"20px" }}>
        <h2 style={{fontSize:"30px"}}>Family Ancestry Hierarchy</h2>

        {family.map((gen, index) => (
          <div key={index} style={{ marginBottom: "30px" }}>
            <h3>{gen.generation}</h3>

            <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
              {gen.members.map((person, i) => (
                <div
                  key={i}
                  style={{
                    boxShadow:"1px 2px 3px",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    background: "#f2f2f2",
                    fontWeight: "bold"
                  }}
                >
                  {person}
                </div>
              ))}
            </div>

            {index !== family.length - 1 && (
              <div style={{ fontSize: "30px", marginTop: "10px" }}>↓</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReactAncestor;