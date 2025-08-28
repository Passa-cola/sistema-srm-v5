export function PublicFooter() {
  return (
    <footer className="bg-card border-t border-border py-6 md:py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div>
            <h4 className="font-semibold text-foreground mb-3 md:mb-4">Contatos de Emergência</h4>
            <div className="space-y-1 md:space-y-2 text-sm md:text-base text-muted-foreground">
              <p>Emergência: 190</p>
              <p>Denúncia Anônima: 181</p>
              <p>Violência Doméstica: 180</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 md:mb-4">Horário de Funcionamento</h4>
            <div className="space-y-1 md:space-y-2 text-sm md:text-base text-muted-foreground">
              <p>Segunda a Sexta: 8h às 18h</p>
              <p>Plantão 24h: Emergências</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 md:mb-4">Endereço</h4>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              R. José do Egito
              <br />
              São Raimundo das Mangabeiras - MA
              <br />
              CEP: 65840-000
            </p>
          </div>
        </div>
        <div className="border-t border-border mt-6 md:mt-8 pt-6 md:pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Polícia Civil de São Raimundo das Mangabeiras. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
