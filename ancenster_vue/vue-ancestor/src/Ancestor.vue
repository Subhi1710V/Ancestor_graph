<script setup>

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
]

</script>

<template>

<div class="container">

<h2 class="head">Family Ancestry Hierarchy</h2>

<div v-for="(gen,index) in family" :key="index" class="generation">

<h3>{{ gen.generation }}</h3>

<div class="members">

<div v-for="(person,i) in gen.members" :key="i" class="member">
{{ person }}
</div>

</div>

<div v-if="index !== family.length-1" class="arrow">
↓
</div>

</div>

</div>

</template>

<style>

.container{
text-align:center;
 height:100vh; 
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
    
    font-size:30px;

}
</style>