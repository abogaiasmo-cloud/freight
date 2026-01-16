import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/vessels',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\VesselController::index
 * @see app/Http/Controllers/VesselController.php:11
 * @route '/vessels'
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
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/vessels/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\VesselController::create
 * @see app/Http/Controllers/VesselController.php:33
 * @route '/vessels/create'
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
* @see \App\Http\Controllers\VesselController::store
 * @see app/Http/Controllers/VesselController.php:37
 * @route '/vessels'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/vessels',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\VesselController::store
 * @see app/Http/Controllers/VesselController.php:37
 * @route '/vessels'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::store
 * @see app/Http/Controllers/VesselController.php:37
 * @route '/vessels'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\VesselController::store
 * @see app/Http/Controllers/VesselController.php:37
 * @route '/vessels'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\VesselController::store
 * @see app/Http/Controllers/VesselController.php:37
 * @route '/vessels'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
export const show = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/vessels/{vessel}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
show.url = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vessel: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    vessel: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vessel: args.vessel,
                }

    return show.definition.url
            .replace('{vessel}', parsedArgs.vessel.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
show.get = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
show.head = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
    const showForm = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
        showForm.get = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\VesselController::show
 * @see app/Http/Controllers/VesselController.php:0
 * @route '/vessels/{vessel}'
 */
        showForm.head = (args: { vessel: string | number } | [vessel: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
export const edit = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/vessels/{vessel}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
edit.url = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vessel: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vessel: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vessel: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vessel: typeof args.vessel === 'object'
                ? args.vessel.id
                : args.vessel,
                }

    return edit.definition.url
            .replace('{vessel}', parsedArgs.vessel.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
edit.get = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
edit.head = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
    const editForm = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
        editForm.get = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\VesselController::edit
 * @see app/Http/Controllers/VesselController.php:50
 * @route '/vessels/{vessel}/edit'
 */
        editForm.head = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
export const update = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/vessels/{vessel}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
update.url = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vessel: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vessel: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vessel: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vessel: typeof args.vessel === 'object'
                ? args.vessel.id
                : args.vessel,
                }

    return update.definition.url
            .replace('{vessel}', parsedArgs.vessel.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
update.put = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
update.patch = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
    const updateForm = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
        updateForm.put = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\VesselController::update
 * @see app/Http/Controllers/VesselController.php:54
 * @route '/vessels/{vessel}'
 */
        updateForm.patch = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\VesselController::destroy
 * @see app/Http/Controllers/VesselController.php:66
 * @route '/vessels/{vessel}'
 */
export const destroy = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/vessels/{vessel}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\VesselController::destroy
 * @see app/Http/Controllers/VesselController.php:66
 * @route '/vessels/{vessel}'
 */
destroy.url = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vessel: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vessel: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vessel: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vessel: typeof args.vessel === 'object'
                ? args.vessel.id
                : args.vessel,
                }

    return destroy.definition.url
            .replace('{vessel}', parsedArgs.vessel.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VesselController::destroy
 * @see app/Http/Controllers/VesselController.php:66
 * @route '/vessels/{vessel}'
 */
destroy.delete = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\VesselController::destroy
 * @see app/Http/Controllers/VesselController.php:66
 * @route '/vessels/{vessel}'
 */
    const destroyForm = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\VesselController::destroy
 * @see app/Http/Controllers/VesselController.php:66
 * @route '/vessels/{vessel}'
 */
        destroyForm.delete = (args: { vessel: number | { id: number } } | [vessel: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const vessels = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default vessels