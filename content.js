/**
 * TEXTOS DO SITE que vêm de listas: itens dos planos, tabela de comparação,
 * serviços do plano personalizado, países e páginas legais.
 * Edite à vontade — o layout se ajusta sozinho.
 */

/**
 * CONTATO: link do WhatsApp e número exibido.
 * O texto depois de "?text=" é a mensagem que já vem escrita para o cliente (espaços viram %20).
 */
export const CONTACT = {
  whatsappUrl: "https://wa.me/447466689871?text=Hi!%20I%20want%20to%20know%20more%20about%20your%20Meta%20Ads%20trial",
  whatsappNumber: "+44 7466 689871",
  email: "molinagrowthagency@gmail.com", // aparece em "Contact us" e no rodapé
};

/**
 * SELOS VERDES de destaque no seletor de plano.
 * Use texto de recomendação ("Recommended", "Top pick"). Só use "Most popular" quando for verdade,
 * ou seja, quando esse for de fato o plano mais vendido: no UK e nos EUA afirmação falsa é propaganda enganosa.
 * Para tirar um selo, deixe o texto vazio: "".
 */
export const BADGES = {
  plan: { premium: "Recommended" },
  months: { 2: "Top pick" },
};

/** Itens mostrados no painel preto ao escolher o plano. */
export const INCLUDED = {
  starter: [
    "Google Ads or Meta Ads (one platform)",
    "Campaign strategy and planning",
    "Keyword research (Google Ads)",
    "Audience and location targeting",
    "Ad creative planning",
    "Basic conversion tracking",
    "Monthly performance report",
  ],
  premium: [
    "Google Ads and Meta Ads",
    "Campaign strategy and planning",
    "Keyword research and audience targeting",
    "Ad creative planning",
    "Conversion tracking and monitoring",
    "Competitor research",
    "Landing page consultation",
    "Social media management",
    "4 social posts per month",
    "Monthly report and recommendations",
  ],
};

/**
 * Tabela "What each plan includes".
 * [serviço, Starter, Premium]  ->  true = incluído, false = não incluído, texto = mostra o texto
 */
export const COMPARE = [
  ["Ad platforms managed", "Google or Meta", "Google and Meta"],
  ["Campaign strategy and planning", true, true],
  ["Keyword research", true, true],
  ["Audience and location targeting", true, true],
  ["Ad creative planning", true, true],
  ["Conversion tracking", "Basic", "Tracking and monitoring"],
  ["Competitor research", false, true],
  ["Landing page consultation", false, true],
  ["Social media management", false, true],
  ["Social posts", false, "4 per month"],
  ["Monthly report", "Performance report", "Report and recommendations"],
];

/** Opções do formulário de plano personalizado. */
export const SERVICES = [
  "Google Ads", "Meta Ads", "Lead Generation", "Social Media Management", "Social Media Posts",
  "Campaign Strategy", "Keyword Research", "Conversion Tracking", "Competitor Research",
  "Landing Page Consultation", "Monthly Reporting", "Marketing Account Audit",
];

/** Países do endereço de cobrança, por região. O primeiro é o padrão. */
export const COUNTRIES = {
  uk: [["GB", "United Kingdom"], ["IE", "Ireland"], ["US", "United States"]],
  us: [["US", "United States"], ["CA", "Canada"], ["GB", "United Kingdom"]],
};

/**
 * Páginas legais (rodapé e checkout). {email} é trocado pelo CONTACT_EMAIL.
 * IMPORTANTE: revise com cuidado — a Stripe pode pedir isso para aprovar a conta.
 */
export const LEGAL = {
  terms: {
    title: "Terms of service",
    sections: [
      ["Service agreement", "Every plan is provided under our Business Marketing Services Agreement, which you review and sign before paying. UK clients sign the agreement governed by the laws of England and Wales; US clients sign the agreement governed by Florida law."],
      ["Read the full agreements", "{agreement_uk}"],
      ["", "{agreement_us}"],
      ["Business customers", "Our plans are for businesses. You confirm at checkout that you are buying for your business and are authorised to sign for it."],
      ["Payment", "Upfront plans are paid in full in advance, with a discount for 2 months or more. Monthly plans are charged automatically each month at the standard rate, with no discount, and end automatically after the number of months you chose. Prices exclude your advertising spend, which you pay directly to Google or Meta."],
      ["No guaranteed results", "Results depend on your market, offer, budget and other factors outside our control, so we don't guarantee a specific number of leads or sales."],
      ["Contact", "Questions about these terms: {email}."],
    ],
  },
  refund: {
    title: "Cancellation and refunds",
    sections: [
      ["Cancelling", "You can cancel at any time by emailing {email}. Cancellation takes effect at the end of the period you have already paid for. For monthly plans, no further monthly payments are taken after that."],
      ["Payments already made", "Fees already paid for a billing period are not automatically refundable if you choose not to use the remaining services in that period, unless a refund is required by law. For upfront plans, the billing period is the full plan length you chose. Where a refund is due, it is calculated fairly, taking account of the services already performed, and paid within 30 days."],
      ["Failed monthly payments", "If a monthly payment fails, your campaigns are paused until the payment is made. If a payment remains unpaid for 3 months, the plan is cancelled and the agreement ends; amounts already due remain payable."],
      ["Advertising spend", "Money you pay directly to Google, Meta or other platforms is not part of our fee and cannot be refunded by us."],
      ["Full terms", "These rules are set out in full in sections 3, 8 and 9 of the service agreement you sign at checkout."],
    ],
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      ["Last updated", "10 November 2026. This policy covers this website, the checkout, the custom-quote and Contact us forms, and the services we provide. A Portuguese version is available; both have the same content."],
      ["Who is responsible for your data", "The controller is Vinicius Conceição Molina, trading as Molina Growth Agency, based in Brazil. Contact for anything about your data: {email}. As a small business we have not appointed a formal data protection officer; this email is our privacy contact."],
      ["Which laws apply", "We handle personal data under Brazil's General Data Protection Law (LGPD, Law 13,709/2018) and, for people in the United Kingdom, the UK GDPR and the Data Protection Act 2018."],
      ["What we collect", "Checkout: business name, registration number, address, the representative's name and role, email and phone. Agreement signature record: typed name, date, time, IP address and agreement version. Forms (custom quote and Contact us): what you type, such as name, business, email, phone and message. Technical: IP address and basic browser data in our hosting provider's security logs. We do not collect card numbers: payments are made on Stripe's page."],
      ["Why we use it and on what legal basis", "To prepare, sign and perform your service agreement, take payments and contact you about the service (performance of a contract). To keep tax, accounting and contract records (legal obligation). To prevent fraud and block sanctioned countries and regions, to answer quote requests and messages, and to keep the site secure (legitimate interests). We do not use your data for advertising, we do not sell it, and we only send marketing messages if you ask for them."],
      ["Who we share it with", "Only providers we need to run the service: Stripe (payments and storage of your signed agreement record), Cloudflare (website hosting and security), Resend (sending emails) and Google (our email inbox). If you hire us, we also use the access you give us to your Google Ads or Meta Ads accounts only to manage your campaigns. We may disclose data when the law or a court requires it."],
      ["International transfers", "We are based in Brazil and our providers process data in other countries, mainly the United States. These transfers are needed to perform your agreement and rely on the providers' contractual safeguards, such as standard contractual clauses."],
      ["How long we keep it", "Agreement and payment records: for the length of the agreement and then up to 6 years, to meet tax rules and legal time limits. Quote requests and messages that do not lead to an agreement: deleted within 12 months."],
      ["Automated checks", "Checkout automatically blocks addresses in sanctioned countries and regions. If you think you were blocked by mistake, email us and a person will review it."],
      ["Your rights", "You can ask to confirm whether we hold your data, access it, correct it, delete it, receive a copy (portability), restrict or object to its use, and know who we share it with. Email {email}; we reply within 15 days, or within one month where UK law gives us that time. Some records must be kept by law even if you ask us to delete them. You can also complain to Brazil's data protection authority (ANPD, gov.br/anpd) or, in the UK, to the Information Commissioner's Office (ico.org.uk)."],
      ["Cookies and storage", "We do not use advertising or tracking cookies. The site saves only your region choice (UK or USA) in your browser. Stripe's payment page uses its own cookies for security and fraud prevention."],
      ["Security", "The site uses HTTPS, card data never reaches our servers, and access keys are kept outside the code. If a security incident is likely to put your rights at risk, we will tell you and the competent authority."],
      ["Children", "Our services are for businesses and are not directed at anyone under 18."],
    ],
  },
};


/** Versão em português das páginas legais (aparece no botão "Português" da janela). */
export const LEGAL_PT = {
  terms: {
    title: "Termos de serviço",
    sections: [
      ["Contrato de serviço", "Todo plano é prestado sob o nosso Contrato de Serviços de Marketing para Empresas, que você revisa e assina antes de pagar. Clientes do Reino Unido assinam o contrato regido pelas leis da Inglaterra e do País de Gales; clientes dos EUA assinam o contrato regido pela lei da Flórida. Os contratos são em inglês, e é a versão em inglês que vale."],
      ["Leia os contratos completos", "{agreement_uk}"],
      ["", "{agreement_us}"],
      ["Clientes empresariais", "Nossos planos são para empresas. No checkout, você confirma que está comprando para a sua empresa e que tem poderes para assinar por ela."],
      ["Pagamento", "Planos à vista são pagos integralmente antes, com desconto a partir de 2 meses. Planos mensais são cobrados automaticamente todo mês pelo valor padrão, sem desconto, e terminam sozinhos depois do número de meses escolhido. Os preços não incluem o investimento em anúncios, que você paga direto ao Google ou à Meta."],
      ["Sem garantia de resultado", "Os resultados dependem do seu mercado, oferta, orçamento e outros fatores fora do nosso controle, por isso não garantimos um número específico de leads ou vendas."],
      ["Contato", "Dúvidas sobre estes termos: {email}."],
    ],
  },
  refund: {
    title: "Cancelamento e reembolso",
    sections: [
      ["Como cancelar", "Você pode cancelar a qualquer momento pelo e-mail {email}. O cancelamento vale a partir do fim do período que você já pagou. Nos planos mensais, nenhuma cobrança nova é feita depois disso."],
      ["Valores já pagos", "Valores já pagos por um período não são reembolsados automaticamente se você decidir não usar o restante dos serviços daquele período, salvo quando a lei exigir. Nos planos à vista, o período é o prazo total escolhido. Quando houver reembolso, ele é calculado de forma justa, considerando os serviços já prestados, e pago em até 30 dias."],
      ["Mensalidade não paga", "Se uma mensalidade não for paga, as campanhas ficam pausadas até o pagamento. Se ficar em aberto por 3 meses, o plano é cancelado e o contrato termina; os valores já vencidos continuam devidos."],
      ["Investimento em anúncios", "O dinheiro que você paga direto ao Google, à Meta ou a outras plataformas não faz parte da nossa taxa e não pode ser reembolsado por nós."],
      ["Regras completas", "Estas regras estão descritas por completo nas cláusulas 3, 8 e 9 do contrato que você assina no checkout."],
    ],
  },
  privacy: {
    title: "Política de privacidade",
    sections: [
      ["Última atualização", "10 de novembro de 2026. Esta política vale para este site, o checkout, os formulários de plano personalizado e Contact us, e os serviços que prestamos. Também existe a versão em inglês, com o mesmo conteúdo."],
      ["Quem é o responsável pelos seus dados", "O controlador é Vinicius Conceição Molina, que atua com o nome Molina Growth Agency, no Brasil. Contato para qualquer assunto sobre seus dados: {email}. Como agente de pequeno porte, não indicamos um encarregado formal (Resolução CD/ANPD nº 2/2022); este e-mail é o nosso canal de atendimento aos titulares."],
      ["Leis aplicáveis", "Tratamos dados pessoais conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018) e, para pessoas no Reino Unido, o UK GDPR e o Data Protection Act 2018."],
      ["Quais dados coletamos", "Checkout: nome da empresa, número de registro, endereço, nome e cargo do representante, e-mail e telefone. Registro da assinatura do contrato: nome digitado, data, hora, endereço IP e versão do contrato. Formulários (plano personalizado e Contact us): o que você digitar, como nome, empresa, e-mail, telefone e mensagem. Dados técnicos: endereço IP e dados básicos do navegador nos registros de segurança do provedor de hospedagem. Não coletamos número de cartão: o pagamento é feito na página da Stripe."],
      ["Para que usamos e com qual base legal", "Para preparar, assinar e cumprir o seu contrato, receber os pagamentos e falar com você sobre o serviço (execução de contrato, art. 7º, V). Para guardar registros fiscais, contábeis e do contrato (cumprimento de obrigação legal, art. 7º, II). Para prevenir fraudes e bloquear países e regiões sancionados, responder pedidos de orçamento e mensagens, e manter o site seguro (legítimo interesse, art. 7º, IX). Não usamos seus dados para publicidade, não vendemos dados e só enviamos mensagens de marketing se você pedir."],
      ["Com quem compartilhamos", "Somente com os fornecedores necessários para o serviço: Stripe (pagamentos e guarda do registro do contrato assinado), Cloudflare (hospedagem e segurança do site), Resend (envio de e-mails) e Google (nossa caixa de e-mail). Se você nos contratar, também usamos os acessos que você der às suas contas do Google Ads ou da Meta Ads apenas para gerir as suas campanhas. Podemos fornecer dados quando a lei ou uma ordem judicial exigir."],
      ["Transferência internacional", "Estamos no Brasil e nossos fornecedores tratam dados em outros países, principalmente nos Estados Unidos. Essas transferências são necessárias para executar o contrato e se apoiam nas garantias contratuais dos fornecedores, como cláusulas-padrão contratuais (art. 33 da LGPD)."],
      ["Por quanto tempo guardamos", "Registros do contrato e dos pagamentos: durante o contrato e depois por até 6 anos, para cumprir regras fiscais e prazos legais. Pedidos de orçamento e mensagens que não viram contrato: apagados em até 12 meses."],
      ["Verificações automáticas", "O checkout bloqueia automaticamente endereços em países e regiões sancionados. Se você achar que foi bloqueado por engano, envie um e-mail e uma pessoa vai revisar (art. 20 da LGPD)."],
      ["Seus direitos", "Você pode pedir a confirmação de que tratamos seus dados, o acesso, a correção, a anonimização, o bloqueio ou a eliminação, a portabilidade, a informação sobre com quem compartilhamos, e se opor a um tratamento. Envie um e-mail para {email}; respondemos em até 15 dias. Alguns registros precisam ser guardados por lei mesmo que você peça a exclusão. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD, gov.br/anpd) ou, no Reino Unido, ao Information Commissioner's Office (ico.org.uk)."],
      ["Cookies e armazenamento", "Não usamos cookies de publicidade nem de rastreamento. O site guarda só a sua escolha de região (UK ou EUA) no seu navegador. A página de pagamento da Stripe usa cookies próprios para segurança e prevenção de fraudes."],
      ["Segurança", "O site usa HTTPS, os dados do cartão nunca passam pelos nossos servidores e as chaves de acesso ficam fora do código. Se um incidente de segurança puder causar risco ou dano relevante, avisaremos você e a autoridade competente."],
      ["Menores de idade", "Nossos serviços são para empresas e não são direcionados a menores de 18 anos."],
    ],
  },
};
