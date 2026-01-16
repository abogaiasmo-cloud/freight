import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
const index7165f5961b1486d714c0f4b36ba3660e = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index7165f5961b1486d714c0f4b36ba3660e.url(options),
    method: 'get',
})

index7165f5961b1486d714c0f4b36ba3660e.definition = {
    methods: ["get","head"],
    url: '/hbls',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
index7165f5961b1486d714c0f4b36ba3660e.url = (options?: RouteQueryOptions) => {
    return index7165f5961b1486d714c0f4b36ba3660e.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
index7165f5961b1486d714c0f4b36ba3660e.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index7165f5961b1486d714c0f4b36ba3660e.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
index7165f5961b1486d714c0f4b36ba3660e.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index7165f5961b1486d714c0f4b36ba3660e.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
    const index7165f5961b1486d714c0f4b36ba3660eForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index7165f5961b1486d714c0f4b36ba3660e.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
        index7165f5961b1486d714c0f4b36ba3660eForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index7165f5961b1486d714c0f4b36ba3660e.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
        index7165f5961b1486d714c0f4b36ba3660eForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index7165f5961b1486d714c0f4b36ba3660e.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index7165f5961b1486d714c0f4b36ba3660e.form = index7165f5961b1486d714c0f4b36ba3660eForm
    /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
const indexad753b5aa62ca6f808868213fff4fb84 = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexad753b5aa62ca6f808868213fff4fb84.url(args, options),
    method: 'get',
})

indexad753b5aa62ca6f808868213fff4fb84.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}/hbls',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
indexad753b5aa62ca6f808868213fff4fb84.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipment: typeof args.shipment === 'object'
                ? args.shipment.id
                : args.shipment,
                }

    return indexad753b5aa62ca6f808868213fff4fb84.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
indexad753b5aa62ca6f808868213fff4fb84.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexad753b5aa62ca6f808868213fff4fb84.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
indexad753b5aa62ca6f808868213fff4fb84.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: indexad753b5aa62ca6f808868213fff4fb84.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
    const indexad753b5aa62ca6f808868213fff4fb84Form = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: indexad753b5aa62ca6f808868213fff4fb84.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
        indexad753b5aa62ca6f808868213fff4fb84Form.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: indexad753b5aa62ca6f808868213fff4fb84.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
        indexad753b5aa62ca6f808868213fff4fb84Form.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: indexad753b5aa62ca6f808868213fff4fb84.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    indexad753b5aa62ca6f808868213fff4fb84.form = indexad753b5aa62ca6f808868213fff4fb84Form

export const index = {
    '/hbls': index7165f5961b1486d714c0f4b36ba3660e,
    '/shipments/{shipment}/hbls': indexad753b5aa62ca6f808868213fff4fb84,
}

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
const createbb4126b0fd6bd1e279436f5c7f88df23 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createbb4126b0fd6bd1e279436f5c7f88df23.url(options),
    method: 'get',
})

createbb4126b0fd6bd1e279436f5c7f88df23.definition = {
    methods: ["get","head"],
    url: '/hbls/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
createbb4126b0fd6bd1e279436f5c7f88df23.url = (options?: RouteQueryOptions) => {
    return createbb4126b0fd6bd1e279436f5c7f88df23.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
createbb4126b0fd6bd1e279436f5c7f88df23.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createbb4126b0fd6bd1e279436f5c7f88df23.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
createbb4126b0fd6bd1e279436f5c7f88df23.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createbb4126b0fd6bd1e279436f5c7f88df23.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
    const createbb4126b0fd6bd1e279436f5c7f88df23Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: createbb4126b0fd6bd1e279436f5c7f88df23.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
        createbb4126b0fd6bd1e279436f5c7f88df23Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: createbb4126b0fd6bd1e279436f5c7f88df23.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
        createbb4126b0fd6bd1e279436f5c7f88df23Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: createbb4126b0fd6bd1e279436f5c7f88df23.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    createbb4126b0fd6bd1e279436f5c7f88df23.form = createbb4126b0fd6bd1e279436f5c7f88df23Form
    /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
const create39a805c8a1e5972a9626856df26f1171 = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create39a805c8a1e5972a9626856df26f1171.url(args, options),
    method: 'get',
})

create39a805c8a1e5972a9626856df26f1171.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}/hbls/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
create39a805c8a1e5972a9626856df26f1171.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipment: typeof args.shipment === 'object'
                ? args.shipment.id
                : args.shipment,
                }

    return create39a805c8a1e5972a9626856df26f1171.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
create39a805c8a1e5972a9626856df26f1171.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create39a805c8a1e5972a9626856df26f1171.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
create39a805c8a1e5972a9626856df26f1171.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create39a805c8a1e5972a9626856df26f1171.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
    const create39a805c8a1e5972a9626856df26f1171Form = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create39a805c8a1e5972a9626856df26f1171.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
        create39a805c8a1e5972a9626856df26f1171Form.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create39a805c8a1e5972a9626856df26f1171.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
        create39a805c8a1e5972a9626856df26f1171Form.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create39a805c8a1e5972a9626856df26f1171.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create39a805c8a1e5972a9626856df26f1171.form = create39a805c8a1e5972a9626856df26f1171Form

export const create = {
    '/hbls/create': createbb4126b0fd6bd1e279436f5c7f88df23,
    '/shipments/{shipment}/hbls/create': create39a805c8a1e5972a9626856df26f1171,
}

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
const store7165f5961b1486d714c0f4b36ba3660e = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store7165f5961b1486d714c0f4b36ba3660e.url(options),
    method: 'post',
})

store7165f5961b1486d714c0f4b36ba3660e.definition = {
    methods: ["post"],
    url: '/hbls',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
store7165f5961b1486d714c0f4b36ba3660e.url = (options?: RouteQueryOptions) => {
    return store7165f5961b1486d714c0f4b36ba3660e.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
store7165f5961b1486d714c0f4b36ba3660e.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store7165f5961b1486d714c0f4b36ba3660e.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
    const store7165f5961b1486d714c0f4b36ba3660eForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store7165f5961b1486d714c0f4b36ba3660e.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
        store7165f5961b1486d714c0f4b36ba3660eForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store7165f5961b1486d714c0f4b36ba3660e.url(options),
            method: 'post',
        })
    
    store7165f5961b1486d714c0f4b36ba3660e.form = store7165f5961b1486d714c0f4b36ba3660eForm
    /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
const storead753b5aa62ca6f808868213fff4fb84 = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storead753b5aa62ca6f808868213fff4fb84.url(args, options),
    method: 'post',
})

storead753b5aa62ca6f808868213fff4fb84.definition = {
    methods: ["post"],
    url: '/shipments/{shipment}/hbls',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
storead753b5aa62ca6f808868213fff4fb84.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipment: typeof args.shipment === 'object'
                ? args.shipment.id
                : args.shipment,
                }

    return storead753b5aa62ca6f808868213fff4fb84.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
storead753b5aa62ca6f808868213fff4fb84.post = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storead753b5aa62ca6f808868213fff4fb84.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
    const storead753b5aa62ca6f808868213fff4fb84Form = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storead753b5aa62ca6f808868213fff4fb84.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
        storead753b5aa62ca6f808868213fff4fb84Form.post = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storead753b5aa62ca6f808868213fff4fb84.url(args, options),
            method: 'post',
        })
    
    storead753b5aa62ca6f808868213fff4fb84.form = storead753b5aa62ca6f808868213fff4fb84Form

export const store = {
    '/hbls': store7165f5961b1486d714c0f4b36ba3660e,
    '/shipments/{shipment}/hbls': storead753b5aa62ca6f808868213fff4fb84,
}

/**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
export const show = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/hbls/{hbl}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
show.url = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { hbl: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    hbl: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        hbl: args.hbl,
                }

    return show.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
show.get = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
show.head = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
    const showForm = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
        showForm.get = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::show
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
        showForm.head = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
export const edit = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/hbls/{hbl}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
edit.url = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { hbl: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    hbl: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        hbl: args.hbl,
                }

    return edit.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
edit.get = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
edit.head = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
    const editForm = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
        editForm.get = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::edit
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}/edit'
 */
        editForm.head = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
export const update = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/hbls/{hbl}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
update.url = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { hbl: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    hbl: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        hbl: args.hbl,
                }

    return update.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
update.put = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
update.patch = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
    const updateForm = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
        updateForm.put = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::update
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
        updateForm.patch = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\HouseBillController::destroy
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
export const destroy = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/hbls/{hbl}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\HouseBillController::destroy
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
destroy.url = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { hbl: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    hbl: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        hbl: args.hbl,
                }

    return destroy.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::destroy
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
destroy.delete = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\HouseBillController::destroy
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
    const destroyForm = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::destroy
 * @see app/Http/Controllers/HouseBillController.php:0
 * @route '/hbls/{hbl}'
 */
        destroyForm.delete = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\HouseBillController::confirm
 * @see app/Http/Controllers/HouseBillController.php:75
 * @route '/hbls/{hbl}/confirm'
 */
export const confirm = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(args, options),
    method: 'post',
})

confirm.definition = {
    methods: ["post"],
    url: '/hbls/{hbl}/confirm',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\HouseBillController::confirm
 * @see app/Http/Controllers/HouseBillController.php:75
 * @route '/hbls/{hbl}/confirm'
 */
confirm.url = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { hbl: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'hbl_id' in args) {
            args = { hbl: args.hbl_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    hbl: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        hbl: typeof args.hbl === 'object'
                ? args.hbl.hbl_id
                : args.hbl,
                }

    return confirm.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::confirm
 * @see app/Http/Controllers/HouseBillController.php:75
 * @route '/hbls/{hbl}/confirm'
 */
confirm.post = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\HouseBillController::confirm
 * @see app/Http/Controllers/HouseBillController.php:75
 * @route '/hbls/{hbl}/confirm'
 */
    const confirmForm = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: confirm.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::confirm
 * @see app/Http/Controllers/HouseBillController.php:75
 * @route '/hbls/{hbl}/confirm'
 */
        confirmForm.post = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: confirm.url(args, options),
            method: 'post',
        })
    
    confirm.form = confirmForm
/**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
export const printDo = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printDo.url(args, options),
    method: 'get',
})

printDo.definition = {
    methods: ["get","head"],
    url: '/hbls/{hbl}/do/print',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
printDo.url = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { hbl: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'hbl_id' in args) {
            args = { hbl: args.hbl_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    hbl: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        hbl: typeof args.hbl === 'object'
                ? args.hbl.hbl_id
                : args.hbl,
                }

    return printDo.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
printDo.get = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printDo.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
printDo.head = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: printDo.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
    const printDoForm = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: printDo.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
        printDoForm.get = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printDo.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::printDo
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
        printDoForm.head = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printDo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    printDo.form = printDoForm
const HouseBillController = { index, create, store, show, edit, update, destroy, confirm, printDo }

export default HouseBillController