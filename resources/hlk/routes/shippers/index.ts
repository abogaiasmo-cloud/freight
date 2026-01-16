import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/shippers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipperController::index
 * @see app/Http/Controllers/ShipperController.php:11
 * @route '/shippers'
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
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/shippers/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipperController::create
 * @see app/Http/Controllers/ShipperController.php:34
 * @route '/shippers/create'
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
* @see \App\Http\Controllers\ShipperController::store
 * @see app/Http/Controllers/ShipperController.php:38
 * @route '/shippers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/shippers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ShipperController::store
 * @see app/Http/Controllers/ShipperController.php:38
 * @route '/shippers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::store
 * @see app/Http/Controllers/ShipperController.php:38
 * @route '/shippers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ShipperController::store
 * @see app/Http/Controllers/ShipperController.php:38
 * @route '/shippers'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ShipperController::store
 * @see app/Http/Controllers/ShipperController.php:38
 * @route '/shippers'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
export const show = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/shippers/{shipper}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
show.url = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipper: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    shipper: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipper: args.shipper,
                }

    return show.definition.url
            .replace('{shipper}', parsedArgs.shipper.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
show.get = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
show.head = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
    const showForm = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
        showForm.get = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipperController::show
 * @see app/Http/Controllers/ShipperController.php:0
 * @route '/shippers/{shipper}'
 */
        showForm.head = (args: { shipper: string | number } | [shipper: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
export const edit = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/shippers/{shipper}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
edit.url = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipper: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipper: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipper: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipper: typeof args.shipper === 'object'
                ? args.shipper.id
                : args.shipper,
                }

    return edit.definition.url
            .replace('{shipper}', parsedArgs.shipper.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
edit.get = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
edit.head = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
    const editForm = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
        editForm.get = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ShipperController::edit
 * @see app/Http/Controllers/ShipperController.php:50
 * @route '/shippers/{shipper}/edit'
 */
        editForm.head = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
export const update = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/shippers/{shipper}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
update.url = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipper: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipper: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipper: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipper: typeof args.shipper === 'object'
                ? args.shipper.id
                : args.shipper,
                }

    return update.definition.url
            .replace('{shipper}', parsedArgs.shipper.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
update.put = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
update.patch = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
    const updateForm = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
        updateForm.put = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\ShipperController::update
 * @see app/Http/Controllers/ShipperController.php:54
 * @route '/shippers/{shipper}'
 */
        updateForm.patch = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\ShipperController::destroy
 * @see app/Http/Controllers/ShipperController.php:66
 * @route '/shippers/{shipper}'
 */
export const destroy = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/shippers/{shipper}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ShipperController::destroy
 * @see app/Http/Controllers/ShipperController.php:66
 * @route '/shippers/{shipper}'
 */
destroy.url = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipper: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { shipper: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    shipper: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        shipper: typeof args.shipper === 'object'
                ? args.shipper.id
                : args.shipper,
                }

    return destroy.definition.url
            .replace('{shipper}', parsedArgs.shipper.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipperController::destroy
 * @see app/Http/Controllers/ShipperController.php:66
 * @route '/shippers/{shipper}'
 */
destroy.delete = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\ShipperController::destroy
 * @see app/Http/Controllers/ShipperController.php:66
 * @route '/shippers/{shipper}'
 */
    const destroyForm = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ShipperController::destroy
 * @see app/Http/Controllers/ShipperController.php:66
 * @route '/shippers/{shipper}'
 */
        destroyForm.delete = (args: { shipper: number | { id: number } } | [shipper: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const shippers = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default shippers