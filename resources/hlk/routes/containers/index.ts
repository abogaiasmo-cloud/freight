import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \ContainerController::store
 * @see [unknown]:0
 * @route '/hbls/{hbl}/containers'
 */
export const store = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/hbls/{hbl}/containers',
} satisfies RouteDefinition<["post"]>

/**
* @see \ContainerController::store
 * @see [unknown]:0
 * @route '/hbls/{hbl}/containers'
 */
store.url = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \ContainerController::store
 * @see [unknown]:0
 * @route '/hbls/{hbl}/containers'
 */
store.post = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \ContainerController::store
 * @see [unknown]:0
 * @route '/hbls/{hbl}/containers'
 */
    const storeForm = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \ContainerController::store
 * @see [unknown]:0
 * @route '/hbls/{hbl}/containers'
 */
        storeForm.post = (args: { hbl: string | number } | [hbl: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \ContainerController::update
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
export const update = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/containers/{container}',
} satisfies RouteDefinition<["put"]>

/**
* @see \ContainerController::update
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
update.url = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { container: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    container: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        container: args.container,
                }

    return update.definition.url
            .replace('{container}', parsedArgs.container.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \ContainerController::update
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
update.put = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \ContainerController::update
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
    const updateForm = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \ContainerController::update
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
        updateForm.put = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \ContainerController::destroy
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
export const destroy = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/containers/{container}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \ContainerController::destroy
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
destroy.url = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { container: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    container: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        container: args.container,
                }

    return destroy.definition.url
            .replace('{container}', parsedArgs.container.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \ContainerController::destroy
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
destroy.delete = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \ContainerController::destroy
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
    const destroyForm = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \ContainerController::destroy
 * @see [unknown]:0
 * @route '/containers/{container}'
 */
        destroyForm.delete = (args: { container: string | number } | [container: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const containers = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default containers