// Interface -> object shapes that you expect to extend
// Supports declaration merging
// Types -> more general -> objects, unions, intersections, functions
// Cannot be reopened -> No merging

interface Box1 {
    width: number;
    height: number;
}

const boxDemo: Box1 = {
    width: 10,
    height: 10
}

/* ! Can't Redeclare type alias name:
* i.e
* * type Bag = { size : number}
* * type Bag = { color : string}
 */

type Bag = {
    size : number,
    color : string,

}