import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/lines',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LineController::index
 * @see app/Http/Controllers/LineController.php:13
 * @route '/lines'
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
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/lines/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LineController::create
 * @see app/Http/Controllers/LineController.php:36
 * @route '/lines/create'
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
* @see \App\Http\Controllers\LineController::store
 * @see app/Http/Controllers/LineController.php:40
 * @route '/lines'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/lines',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LineController::store
 * @see app/Http/Controllers/LineController.php:40
 * @route '/lines'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::store
 * @see app/Http/Controllers/LineController.php:40
 * @route '/lines'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\LineController::store
 * @see app/Http/Controllers/LineController.php:40
 * @route '/lines'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\LineController::store
 * @see app/Http/Controllers/LineController.php:40
 * @route '/lines'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
export const show = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/lines/{line}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
show.url = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { line: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    line: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        line: args.line,
                }

    return show.definition.url
            .replace('{line}', parsedArgs.line.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
show.get = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
show.head = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
    const showForm = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
        showForm.get = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LineController::show
 * @see app/Http/Controllers/LineController.php:0
 * @route '/lines/{line}'
 */
        showForm.head = (args: { line: string | number } | [line: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
export const edit = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/lines/{line}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
edit.url = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { line: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { line: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    line: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        line: typeof args.line === 'object'
                ? args.line.id
                : args.line,
                }

    return edit.definition.url
            .replace('{line}', parsedArgs.line.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
edit.get = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
edit.head = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
    const editForm = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
        editForm.get = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LineController::edit
 * @see app/Http/Controllers/LineController.php:53
 * @route '/lines/{line}/edit'
 */
        editForm.head = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
export const update = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/lines/{line}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
update.url = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { line: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { line: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    line: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        line: typeof args.line === 'object'
                ? args.line.id
                : args.line,
                }

    return update.definition.url
            .replace('{line}', parsedArgs.line.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
update.put = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
update.patch = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
    const updateForm = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
        updateForm.put = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\LineController::update
 * @see app/Http/Controllers/LineController.php:57
 * @route '/lines/{line}'
 */
        updateForm.patch = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\LineController::destroy
 * @see app/Http/Controllers/LineController.php:69
 * @route '/lines/{line}'
 */
export const destroy = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/lines/{line}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\LineController::destroy
 * @see app/Http/Controllers/LineController.php:69
 * @route '/lines/{line}'
 */
destroy.url = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { line: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { line: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    line: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        line: typeof args.line === 'object'
                ? args.line.id
                : args.line,
                }

    return destroy.definition.url
            .replace('{line}', parsedArgs.line.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LineController::destroy
 * @see app/Http/Controllers/LineController.php:69
 * @route '/lines/{line}'
 */
destroy.delete = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\LineController::destroy
 * @see app/Http/Controllers/LineController.php:69
 * @route '/lines/{line}'
 */
    const destroyForm = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\LineController::destroy
 * @see app/Http/Controllers/LineController.php:69
 * @route '/lines/{line}'
 */
        destroyForm.delete = (args: { line: number | { id: number } } | [line: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const lines = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default lines