import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
export const print = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: print.url(args, options),
    method: 'get',
})

print.definition = {
    methods: ["get","head"],
    url: '/hbls/{hbl}/do/print',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
print.url = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions) => {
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

    return print.definition.url
            .replace('{hbl}', parsedArgs.hbl.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
print.get = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: print.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
print.head = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: print.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
    const printForm = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: print.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
        printForm.get = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: print.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HouseBillController::print
 * @see app/Http/Controllers/HouseBillController.php:120
 * @route '/hbls/{hbl}/do/print'
 */
        printForm.head = (args: { hbl: number | { hbl_id: number } } | [hbl: number | { hbl_id: number } ] | number | { hbl_id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: print.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    print.form = printForm
const doMethod = {
    print: Object.assign(print, print),
}

export default doMethod