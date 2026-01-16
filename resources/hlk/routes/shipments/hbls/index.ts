import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
export const index = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}/hbls',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
index.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
index.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
index.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
    const indexForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
        indexForm.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::index
 * @see app/Http/Controllers/HouseBillController.php:20
 * @route '/shipments/{shipment}/hbls'
 */
        indexForm.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
const hbls = {
    index: Object.assign(index, index),
}

export default hbls