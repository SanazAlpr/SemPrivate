
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>
		};
		Pathname(): "/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/images/hero/city.webp" | "/images/hero/sky.webp" | "/images/hero/towers/asinelli.webp" | "/images/hero/towers/garisenda.webp" | "/semantics-2027-hero-assets/static/images/hero/city.webp" | "/semantics-2027-hero-assets/static/images/hero/sky.webp" | "/semantics-2027-hero-assets/static/images/hero/towers/asinelli.webp" | "/semantics-2027-hero-assets/static/images/hero/towers/garisenda.webp" | "/semantics-2027-logo.svg" | string & {};
	}
}