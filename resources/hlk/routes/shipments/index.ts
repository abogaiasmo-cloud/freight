import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import hbls from './hbls'
/**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/shipments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipmentController::index
 * @see app/Http/Controllers/ShipmentController.php:18
 * @route '/shipments'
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
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/shipments/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipmentController::create
 * @see app/Http/Controllers/ShipmentController.php:45
 * @route '/shipments/create'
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
* @see \App\Http\Controllers\ShipmentController::store
 * @see app/Http/Controllers/ShipmentController.php:71
 * @route '/shipments'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/shipments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ShipmentController::store
 * @see app/Http/Controllers/ShipmentController.php:71
 * @route '/shipments'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::store
 * @see app/Http/Controllers/ShipmentController.php:71
 * @route '/shipments'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ShipmentController::store
 * @see app/Http/Controllers/ShipmentController.php:71
 * @route '/shipments'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::store
 * @see app/Http/Controllers/ShipmentController.php:71
 * @route '/shipments'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
export const show = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
show.url = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    shipment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipment: args.shipment,
                }

    return show.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
show.get = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
show.head = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
    const showForm = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
        showForm.get = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipmentController::show
 * @see app/Http/Controllers/ShipmentController.php:0
 * @route '/shipments/{shipment}'
 */
        showForm.head = (args: { shipment: string | number } | [shipment: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
export const edit = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
edit.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
edit.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
edit.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
    const editForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
        editForm.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipmentController::edit
 * @see app/Http/Controllers/ShipmentController.php:57
 * @route '/shipments/{shipment}/edit'
 */
        editForm.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
export const update = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/shipments/{shipment}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
update.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
update.put = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
update.patch = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
    const updateForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
        updateForm.put = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\ShipmentController::update
 * @see app/Http/Controllers/ShipmentController.php:77
 * @route '/shipments/{shipment}'
 */
        updateForm.patch = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\ShipmentController::destroy
 * @see app/Http/Controllers/ShipmentController.php:83
 * @route '/shipments/{shipment}'
 */
export const destroy = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/shipments/{shipment}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ShipmentController::destroy
 * @see app/Http/Controllers/ShipmentController.php:83
 * @route '/shipments/{shipment}'
 */
destroy.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentController::destroy
 * @see app/Http/Controllers/ShipmentController.php:83
 * @route '/shipments/{shipment}'
 */
destroy.delete = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\ShipmentController::destroy
 * @see app/Http/Controllers/ShipmentController.php:83
 * @route '/shipments/{shipment}'
 */
    const destroyForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ShipmentController::destroy
 * @see app/Http/Controllers/ShipmentController.php:83
 * @route '/shipments/{shipment}'
 */
        destroyForm.delete = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const shipments = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
hbls: Object.assign(hbls, hbls),
}

export default shipments