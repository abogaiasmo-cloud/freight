import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/ports',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PortController::index
 * @see app/Http/Controllers/PortController.php:16
 * @route '/ports'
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
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/ports/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PortController::create
 * @see app/Http/Controllers/PortController.php:25
 * @route '/ports/create'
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
* @see \App\Http\Controllers\PortController::store
 * @see app/Http/Controllers/PortController.php:30
 * @route '/ports'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/ports',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PortController::store
 * @see app/Http/Controllers/PortController.php:30
 * @route '/ports'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::store
 * @see app/Http/Controllers/PortController.php:30
 * @route '/ports'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PortController::store
 * @see app/Http/Controllers/PortController.php:30
 * @route '/ports'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PortController::store
 * @see app/Http/Controllers/PortController.php:30
 * @route '/ports'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
export const show = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/ports/{port}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
show.url = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { port: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    port: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        port: args.port,
                }

    return show.definition.url
            .replace('{port}', parsedArgs.port.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
show.get = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
show.head = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
    const showForm = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
        showForm.get = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PortController::show
 * @see app/Http/Controllers/PortController.php:0
 * @route '/ports/{port}'
 */
        showForm.head = (args: { port: string | number } | [port: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
export const edit = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/ports/{port}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
edit.url = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { port: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { port: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    port: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        port: typeof args.port === 'object'
                ? args.port.id
                : args.port,
                }

    return edit.definition.url
            .replace('{port}', parsedArgs.port.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
edit.get = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
edit.head = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
    const editForm = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
        editForm.get = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PortController::edit
 * @see app/Http/Controllers/PortController.php:44
 * @route '/ports/{port}/edit'
 */
        editForm.head = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
export const update = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/ports/{port}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
update.url = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { port: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { port: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    port: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        port: typeof args.port === 'object'
                ? args.port.id
                : args.port,
                }

    return update.definition.url
            .replace('{port}', parsedArgs.port.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
update.put = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
update.patch = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
    const updateForm = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
        updateForm.put = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\PortController::update
 * @see app/Http/Controllers/PortController.php:49
 * @route '/ports/{port}'
 */
        updateForm.patch = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\PortController::destroy
 * @see app/Http/Controllers/PortController.php:55
 * @route '/ports/{port}'
 */
export const destroy = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/ports/{port}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\PortController::destroy
 * @see app/Http/Controllers/PortController.php:55
 * @route '/ports/{port}'
 */
destroy.url = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { port: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { port: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    port: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        port: typeof args.port === 'object'
                ? args.port.id
                : args.port,
                }

    return destroy.definition.url
            .replace('{port}', parsedArgs.port.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortController::destroy
 * @see app/Http/Controllers/PortController.php:55
 * @route '/ports/{port}'
 */
destroy.delete = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\PortController::destroy
 * @see app/Http/Controllers/PortController.php:55
 * @route '/ports/{port}'
 */
    const destroyForm = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PortController::destroy
 * @see app/Http/Controllers/PortController.php:55
 * @route '/ports/{port}'
 */
        destroyForm.delete = (args: { port: number | { id: number } } | [port: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const ports = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default ports