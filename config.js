// Ligação ao projeto Supabase do painel. A chave "anon" é pública por natureza:
// o acesso aos dados é controlado pelo início de sessão e pelas regras da base de dados.
window.PAINEL_CFG={
  url:'https://esuxcocwnkuuckvdagyp.supabase.co',     // por exemplo https://abcdefgh.supabase.co
  chave:'sb_publishable_DxGs3pBOFrTRNt7L90r4zw_pMhVWo8B'    // chave "anon public" do projeto
  ,microsoft:true   // mostra o botão "Entrar com Microsoft 365"
  // férias e pessoas sincronizadas com manutencoes.wegarden.pt (ver web/manutencoes-funcao.ts); a chave é a pública
  ,manutencoes:{url:'https://bvliapasxiamzaulnxnh.supabase.co/functions/v1/painel-ligacao',chave:'sb_publishable_usmEjWFbhc1bDwRQN8RcyQ_trZRNYur'}
};
