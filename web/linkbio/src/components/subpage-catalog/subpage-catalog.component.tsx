import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  Badge,
  buttonVariants,
  Card,
  CardContent,
  CardMedia,
  CardMediaFrame,
  ClockIcon,
  Link,
  MessageIcon,
  SparklesIcon,
  TagIcon,
} from '@opalacorp/ametista';
import {
  Box,
  Container,
  Heading,
  Inline,
  LandmarkFooter,
  LandmarkHeader,
  List,
  ListItem,
  Main,
  Nav,
  Region,
  Span,
  Stack,
  Text,
} from '@opalacorp/ametista/primitives';
import type { SiteConfig, SubpageConfig } from '../../config/site.config';
import { buildWhatsAppLink } from '../../lib/whatsapp';

export interface SubpageCatalogProps {
  config: SiteConfig;
  page: SubpageConfig;
}

export function SubpageCatalog({ config, page }: SubpageCatalogProps) {
  const defaultWhatsappUrl = buildWhatsAppLink(
    config.contact.whatsapp,
    `Olá! Vim pela página ${page.title} e gostaria de mais informações.`
  );

  return (
    <Main className="min-h-screen px-4 py-8 sm:py-12">
      <Container className="mx-auto max-w-md">
        <Stack space={5}>
          <Nav aria-label="Navegação do hub">
            <Inline justify="between" align="center" wrap={false}>
              <Link
                href="/"
                underline="none"
                variant="inherit"
                className="inline-flex items-center gap-1.5 rounded-am-full border border-am-border bg-am-surface px-3.5 py-1.5 text-xs font-semibold text-am-foreground shadow-am-sm transition hover:border-am-primary"
              >
                <ArrowLeftIcon className="size-3.5 text-am-primary" aria-hidden="true" />
                <Span>Voltar ao hub</Span>
              </Link>

              {config.subpages.length > 1 ? (
                <Inline space={2} wrap={false}>
                  {config.subpages.map((entry) => {
                    const isActive = entry.slug === page.slug;
                    return (
                      <Link
                        key={entry.slug}
                        href={`/${entry.slug}`}
                        underline="none"
                        variant="inherit"
                        className={
                          isActive
                            ? 'rounded-am-full bg-am-primary px-3 py-1.5 text-xs font-semibold text-am-primary-fg shadow-am-sm'
                            : 'rounded-am-full border border-am-border bg-am-surface px-3 py-1.5 text-xs font-medium text-am-muted transition hover:border-am-primary hover:text-am-foreground'
                        }
                      >
                        {entry.navLabel}
                      </Link>
                    );
                  })}
                </Inline>
              ) : null}
            </Inline>
          </Nav>

          <LandmarkHeader>
            <Card variant="elevated" shape="lg" className="hub-surface border-am-border/80">
              <CardContent className="px-6 py-6">
                <Stack space={3} align="start">
                  {page.badge ? (
                    <Badge tone="primary" appearance="soft">
                      <TagIcon className="size-3" aria-hidden="true" />
                      {page.badge}
                    </Badge>
                  ) : null}
                  <Heading level={1} className="text-2xl font-bold tracking-tight text-am-foreground">
                    {page.title}
                  </Heading>
                  {page.subtitle ? (
                    <Text className="text-sm leading-relaxed text-am-muted">{page.subtitle}</Text>
                  ) : null}
                </Stack>
              </CardContent>
            </Card>
          </LandmarkHeader>

          {page.categories.map((category) => (
            <Region key={category.id} aria-labelledby={`cat-${category.id}`}>
              <Stack space={3}>
                <Stack space={1}>
                  <Heading
                    level={2}
                    id={`cat-${category.id}`}
                    className="text-lg font-bold tracking-tight text-am-foreground"
                  >
                    {category.title}
                  </Heading>
                  {category.description ? (
                    <Text className="text-xs text-am-muted">{category.description}</Text>
                  ) : null}
                </Stack>

                <List className="flex flex-col gap-3">
                  {category.items.map((item) => {
                    const itemUrl = buildWhatsAppLink(
                      config.contact.whatsapp,
                      item.whatsappMessage ??
                        `Olá! Gostaria de consultar "${item.name}" (${page.title}).`
                    );
                    return (
                      <ListItem key={item.id}>
                        <Card
                          variant={item.highlighted ? 'interactive' : 'elevated'}
                          shape="lg"
                          className="hub-surface"
                        >
                          {item.imageUrl ? (
                            <CardMediaFrame
                              topLeft={
                                item.highlighted ? (
                                  <Badge tone="primary" appearance="solid">
                                    <SparklesIcon className="size-3" aria-hidden="true" />
                                    Destaque
                                  </Badge>
                                ) : undefined
                              }
                            >
                              <CardMedia
                                src={item.imageUrl}
                                alt={item.imageAlt ?? item.name}
                                aspectRatio="16/9"
                              />
                            </CardMediaFrame>
                          ) : null}
                          <CardContent className="px-4 py-4">
                            <Stack space={3}>
                              <Inline justify="between" align="start" wrap={false} space={3}>
                                <Stack space={1} className="min-w-0 flex-1">
                                  <Inline space={2} align="center">
                                    <Heading
                                      level={3}
                                      className="text-sm font-bold text-am-foreground"
                                    >
                                      {item.name}
                                    </Heading>
                                    {item.highlighted && !item.imageUrl ? (
                                      <Badge tone="primary" appearance="soft">
                                        <SparklesIcon className="size-3" aria-hidden="true" />
                                        Destaque
                                      </Badge>
                                    ) : null}
                                  </Inline>
                                  {item.description ? (
                                    <Text className="text-xs leading-relaxed text-am-muted">
                                      {item.description}
                                    </Text>
                                  ) : null}
                                </Stack>
                              </Inline>

                              <Inline justify="between" align="center" wrap={false} space={2}>
                                <Inline space={2} align="center">
                                  <Box className="rounded-am-md bg-am-secondary px-2.5 py-1">
                                    <Span className="text-xs font-bold text-am-secondary-fg">
                                      {item.priceLabel}
                                    </Span>
                                  </Box>
                                  {item.duration ? (
                                    <Inline space={1} align="center" className="text-xs text-am-muted">
                                      <ClockIcon className="size-3.5" aria-hidden="true" />
                                      <Span>{item.duration}</Span>
                                    </Inline>
                                  ) : null}
                                </Inline>

                                <Link
                                  href={itemUrl}
                                  external
                                  showExternalIcon={false}
                                  variant="inherit"
                                  underline="none"
                                  data-track-link={
                                    config.tracking.enabled ? `${page.slug}-${item.id}` : undefined
                                  }
                                  className={`${buttonVariants({ variant: 'primary', size: 'sm' })} hover:opacity-100`}
                                >
                                  <MessageIcon className="size-3.5" aria-hidden="true" />
                                  <Span>{page.ctaLabel}</Span>
                                </Link>
                              </Inline>
                            </Stack>
                          </CardContent>
                        </Card>
                      </ListItem>
                    );
                  })}
                </List>
              </Stack>
            </Region>
          ))}

          {page.disclaimer ? (
            <Card variant="outlined" shape="lg" className="hub-surface">
              <CardContent className="px-4 py-3.5">
                <Text className="text-xs leading-relaxed text-am-muted">{page.disclaimer}</Text>
              </CardContent>
            </Card>
          ) : null}

          <Link
            href={defaultWhatsappUrl}
            external
            showExternalIcon={false}
            variant="inherit"
            underline="none"
            className={`${buttonVariants({ variant: 'secondary', size: 'lg', fullWidth: true })} hover:opacity-100`}
          >
            <MessageIcon className="size-4" aria-hidden="true" />
            <Span>Tirar dúvida no WhatsApp</Span>
            <ArrowUpRightIcon className="size-4 opacity-80" aria-hidden="true" />
          </Link>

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
