
/* Dashboard mock KPIs - você pode substituir por dados reais do seu backend/planilha */
(function(){
  const today = new Date();
  document.getElementById('year').textContent = today.getFullYear();

  // KPIs simulados
  const kpiHoje = document.getElementById('kpiHoje');
  const kpiMes  = document.getElementById('kpiMes');
  const kpiObras = document.getElementById('kpiObras');

  // Exemplo básico
  const totalHoje = Math.floor(Math.random()*40)+20;
  const totalMes  = Math.floor(Math.random()*900)+300;
  const obrasAtivas = Math.floor(Math.random()*6)+2;

  kpiHoje.textContent = totalHoje;
  kpiMes.textContent = totalMes;
  kpiObras.textContent = obrasAtivas;

  // Link de demonstração
  document.getElementById('demoLink').addEventListener('click', (e)=>{
    e.preventDefault();
    alert('Este link pode apontar para outra página do seu portal. Personalize conforme necessário.');

    
  });
})();
