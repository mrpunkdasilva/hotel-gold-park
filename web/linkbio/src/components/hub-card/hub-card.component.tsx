import {
  ArrowUpRightIcon,
  Avatar,
  Badge,
  buttonVariants,
  CalendarIcon,
  Card,
  CardContent,
  ChevronRightIcon,
  ClockIcon,
  GlobeIcon,
  Link,
  MailIcon,
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
  StoreIcon,
} from '@opalacorp/ametista';
import {
  Box,
  Container,
  Grid,
  Heading,
  Inline,
  LandmarkFooter,
  LandmarkHeader,
  List,
  ListItem,
  Main,
  Region,
  Span,
  Stack,
  Text,
} from '@opalacorp/ametista/primitives';
import type { HubLink, SiteConfig } from '../../config/site.config';
import type { OpenStatus } from '../../lib/hours';
import { buildWhatsAppLink } from '../../lib/whatsapp';

export interface HubCardProps {
  config: SiteConfig;
  openStatus: OpenStatus;
}

const DAY_LABELS: Record<string, string> = {
  'Mo-Fr': 'Seg a Sex',
  'Mo-Sa': 'Seg a Sáb',
  Sa: 'Sábado',
  Su: 'Domingo',
};

function formatSchemaDays(schemaDays: string): string {
  return DAY_LABELS[schemaDays] ?? schemaDays;
}

function renderLinkIcon(kind: HubLink['kind']) {
  const iconClass = 'size-4 shrink-0';
  switch (kind) {
    case 'whatsapp':
      return <MessageIcon className={iconClass} aria-hidden="true" />;
    case 'maps':
      return <MapPinIcon className={iconClass} aria-hidden="true" />;
    case 'catalog':
      return <StoreIcon className={iconClass} aria-hidden="true" />;
    case 'booking':
      return <CalendarIcon className={iconClass} aria-hidden="true" />;
    default:
      return <GlobeIcon className={iconClass} aria-hidden="true" />;
  }
}

export function HubCard({ config, openStatus }: HubCardProps) {
  const whatsappUrl = buildWhatsAppLink(config.contact.whatsapp, config.contact.whatsappDefaultMessage);
  const secondaryLinks = config.links.filter((link) => !(link.kind === 'whatsapp' && link.highlighted));
  const primaryLink = config.links.find((link) => link.kind === 'whatsapp' && link.highlighted);

  return (
    <Main className="min-h-screen px-4 py-8 sm:py-12">
      <Container className="mx-auto max-w-md">
        <Stack space={5}>
          <LandmarkHeader>
            <Card variant="elevated" shape="lg" className="hub-surface border-am-border/80">
              <CardContent className="px-6 py-7">
                <Stack space={4} align="center" className="text-center">
                  {config.identity.avatarUrl ? (
                    <Box className="rounded-am-lg bg-[#25282D] p-2.5 ring-2 ring-[#B89B78]/65 shadow-am-sm">
                      <img
                        src={config.identity.avatarUrl}
                        alt={config.identity.name}
                        className="size-20 object-contain"
                      />
                    </Box>
                  ) : (
                    <Box className="rounded-am-full p-1 ring-2 ring-am-primary/25 shadow-am-sm">
                      <Avatar
                        alt={config.identity.name}
                        initials={config.identity.avatarFallback}
                        size="lg"
                        className="size-16 text-lg bg-am-primary text-am-primary-fg"
                      />
                    </Box>
                  )}

                  <Stack space={2} align="center">
                    <Badge
                      data-open-status
                      tone={openStatus.isOpen ? 'success' : 'neutral'}
                      appearance="soft"
                    >
                      <ClockIcon className="size-3.5" aria-hidden="true" />
                      <Span data-open-status-label>{openStatus.label}</Span>
                    </Badge>
                    <Heading level={1} className="text-2xl font-bold tracking-tight text-am-foreground">
                      {config.identity.name}
                    </Heading>
                    <Text className="max-w-xs text-sm leading-relaxed text-am-muted">
                      {config.identity.tagline}
                    </Text>
                  </Stack>

                  <Inline justify="center" space={2} className="text-xs font-medium text-am-muted">
                    <MapPinIcon className="size-3.5 text-am-primary" aria-hidden="true" />
                    <Span>
                      {config.identity.city} — {config.identity.state}
                    </Span>
                  </Inline>

                  <Link
                    href={whatsappUrl}
                    external
                    showExternalIcon={false}
                    variant="inherit"
                    underline="none"
                    data-track-link={config.tracking.enabled ? (primaryLink?.id ?? 'whatsapp') : undefined}
                    className={`${buttonVariants({ variant: 'primary', size: 'lg', fullWidth: true })} hover:opacity-100`}
                  >
                    <MessageIcon className="size-4" aria-hidden="true" />
                    <Span>{primaryLink?.label ?? 'Falar no WhatsApp'}</Span>
                    <ArrowUpRightIcon className="size-4 opacity-85" aria-hidden="true" />
                  </Link>
                </Stack>
              </CardContent>
            </Card>
          </LandmarkHeader>

          <Region aria-label="Ações rápidas">
            <Grid columns={config.contact.email ? 3 : 2} space={3}>
              <Link
                href={`tel:+55${config.contact.phone}`}
                underline="none"
                variant="inherit"
                className="block rounded-am-lg border border-am-border bg-am-surface px-3 py-3 text-center shadow-am-sm transition hover:-translate-y-0.5 hover:border-am-primary"
              >
                <Stack space={1} align="center">
                  <PhoneIcon className="size-4 text-am-primary" aria-hidden="true" />
                  <Span className="text-xs font-semibold text-am-foreground">Ligar</Span>
                </Stack>
              </Link>

              <Link
                href={config.contact.mapUrl}
                external
                showExternalIcon={false}
                underline="none"
                variant="inherit"
                className="block rounded-am-lg border border-am-border bg-am-surface px-3 py-3 text-center shadow-am-sm transition hover:-translate-y-0.5 hover:border-am-primary"
              >
                <Stack space={1} align="center">
                  <MapPinIcon className="size-4 text-am-primary" aria-hidden="true" />
                  <Span className="text-xs font-semibold text-am-foreground">Mapa</Span>
                </Stack>
              </Link>

              {config.contact.email ? (
                <Link
                  href={`mailto:${config.contact.email}`}
                  underline="none"
                  variant="inherit"
                  className="block rounded-am-lg border border-am-border bg-am-surface px-3 py-3 text-center shadow-am-sm transition hover:-translate-y-0.5 hover:border-am-primary"
                >
                  <Stack space={1} align="center">
                    <MailIcon className="size-4 text-am-primary" aria-hidden="true" />
                    <Span className="text-xs font-semibold text-am-foreground">E-mail</Span>
                  </Stack>
                </Link>
              ) : null}
            </Grid>
          </Region>

          {secondaryLinks.length > 0 ? (
            <Region aria-label="Links principais">
              <List className="flex flex-col gap-2.5">
                {secondaryLinks.map((link) => {
                  const resolvedHref = link.kind === 'whatsapp' ? whatsappUrl : link.href;
                  const isExternal = resolvedHref.startsWith('http');
                  return (
                    <ListItem key={link.id}>
                      <Link
                        href={resolvedHref}
                        external={isExternal}
                        showExternalIcon={false}
                        underline="none"
                        variant="inherit"
                        data-track-link={config.tracking.enabled ? link.id : undefined}
                        className="flex w-full items-center gap-3 rounded-am-lg border border-am-border bg-am-surface px-4 py-3.5 shadow-am-sm transition hover:-translate-y-0.5 hover:border-am-primary hover:shadow-am-md"
                      >
                        <Box className="flex size-10 shrink-0 items-center justify-center rounded-am-md bg-am-secondary text-am-primary">
                          {renderLinkIcon(link.kind)}
                        </Box>
                        <Stack space={0} className="min-w-0 flex-1 text-left">
                          <Span className="truncate text-sm font-semibold text-am-foreground">
                            {link.label}
                          </Span>
                          {link.description ? (
                            <Span className="truncate text-xs text-am-muted">
                              {link.description}
                            </Span>
                          ) : null}
                        </Stack>
                        <ChevronRightIcon className="size-4 shrink-0 text-am-muted" aria-hidden="true" />
                      </Link>
                    </ListItem>
                  );
                })}
              </List>
            </Region>
          ) : null}

          <Card variant="outlined" shape="lg" className="hub-surface">
            <CardContent className="px-5 py-4">
              <Stack space={3}>
                <Inline space={2} align="start" wrap={false}>
                  <MapPinIcon className="mt-0.5 size-4 shrink-0 text-am-primary" aria-hidden="true" />
                  <Stack space={0}>
                    <Text className="text-sm font-semibold text-am-foreground">Endereço</Text>
                    <Text className="text-xs leading-relaxed text-am-muted">
                      {config.contact.address} · CEP {config.contact.zipCode}
                    </Text>
                  </Stack>
                </Inline>

                <Inline space={2} align="start" wrap={false}>
                  <ClockIcon className="mt-0.5 size-4 shrink-0 text-am-primary" aria-hidden="true" />
                  <Stack space={1} className="flex-1">
                    <Text className="text-sm font-semibold text-am-foreground">Horários</Text>
                    <List className="flex flex-col gap-0.5">
                      {config.hours.map((entry) => (
                        <ListItem key={`${entry.schemaDays}-${entry.opens}`}>
                          <Inline justify="between" className="text-xs text-am-muted">
                            <Span>{formatSchemaDays(entry.schemaDays)}</Span>
                            <Span className="font-medium text-am-foreground">
                              {entry.opens} – {entry.closes}
                            </Span>
                          </Inline>
                        </ListItem>
                      ))}
                    </List>
                  </Stack>
                </Inline>

                <Link
                  href={config.contact.mapUrl}
                  external
                  size="sm"
                  className="pt-1 font-semibold"
                >
                  Ver rota no Google Maps
                </Link>
              </Stack>
            </CardContent>
          </Card>

          <LandmarkFooter className="pt-1">
            <Stack space={2} align="center" className="text-center">
              <Inline justify="center" space={4} className="text-xs text-am-muted">
                <Link href="/privacy" variant="subtle" size="sm">
                  Privacidade
                </Link>
                <Span aria-hidden="true">·</Span>
                <Link href="/terms" variant="subtle" size="sm">
                  Termos
                </Link>
              </Inline>
              <Text className="text-xs text-am-muted">
                © {new Date().getFullYear()} {config.identity.name}
              </Text>
            </Stack>
          </LandmarkFooter>
        </Stack>
      </Container>
    </Main>
  );
}
