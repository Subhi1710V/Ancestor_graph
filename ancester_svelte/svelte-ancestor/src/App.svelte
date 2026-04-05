<script>

let family = [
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
]

</script>

<div class="container">

<h2 class="head">Family Ancestry Hierarchy</h2>

{#each family as gen, index}

<div class="generation">

<h3>{gen.generation}</h3>

<div class="members">

{#each gen.members as person}
<div class="member">{person}</div>
{/each}

</div>

{#if index !== family.length - 1}
<div class="arrow">↓</div>
{/if}

</div>

{/each}

</div>

<style>

.container{
text-align:center;
min-height:100vh;
background:#0096c7;
}

.generation{
margin-bottom:30px;
}

.members{
display:flex;
justify-content:center;
gap:20px;

}

.member{
padding:10px 20px;
border-radius:8px;
background:#f2f2f2;
font-weight:bold;
box-shadow:1px 2px 3px;
}

.arrow{
font-size:30px;
margin-top:10px;
}

.head{
padding:50px;
margin:30px;
font-size:28px;
}

</style>