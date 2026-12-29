export interface HeroAction {
  readonly label: string;
  readonly href: string;
}

export interface HeroContent {
  readonly availability: string;
  readonly role: string;
  readonly title: string;
  readonly titleHighlight: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly callout: string;

  readonly actions: {
    readonly experiences: HeroAction;
    readonly contact: HeroAction;
    readonly resume: HeroAction;
  };

  readonly profile: {
    readonly name: string;
    readonly imageSrc: string;
    readonly imageAlt: string;
    readonly location: string;
  };
}