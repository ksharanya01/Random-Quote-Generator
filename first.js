const quotes = [
  "Good things take time.",
  "The only limit to our realization of tomorrow is our doubts of today.",
  "In the middle of every difficulty lies opportunity.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Happiness depends upon ourselves.",
  "Do what you can, with what you have, where you are.",
  "Believe you can and you’re halfway there.",
  "Act as if what you do makes a difference. It does.",
  "Keep your face always toward the sunshine—and shadows will fall behind you.",
  "Opportunities don’t happen, you create them.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Dream big and dare to fail.",
  "It always seems impossible until it’s done.",
  "Turn your wounds into wisdom.",
  "Start where you are. Use what you have. Do what you can.",
  "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
  "With the new day comes new strength and new thoughts.",
  "Do not wait to strike till the iron is hot; but make it hot by striking.",
  "The best way to predict the future is to create it.",
  "Fall seven times and stand up eight."
];
 const button=document.querySelector('button')
 const quote=document.querySelector('h1')
 button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*20)
    quote.textContent=quotes[index];
    
 })