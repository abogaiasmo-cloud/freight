import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import doMethod from './do'
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/hbls',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/hbls'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/hbls/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/hbls/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
export const create = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}/hbls/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
create.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return create.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
create.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
create.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
    const createForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
        createForm.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::create
 * @see app/Http/Controllers/HouseBillController.php:34
 * @route '/shipments/{shipment}/hbls/create'
 */
        createForm.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/hbls',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/hbls'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
export const store = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/shipments/{shipment}/hbls',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
store.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
store.post = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
    const storeForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::store
 * @see app/Http/Controllers/HouseBillController.php:43
 * @route '/shipments/{shipment}/hbls'
 */
        storeForm.post = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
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
const hbls = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
confirm: Object.assign(confirm, confirm),
do: Object.assign(doMethod, doMethod),
}

export default hbls