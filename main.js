function knightMoves(start, end){
    if (!Array.isArray(start) || !Array.isArray(end)) throw TypeError("argumnets should arrays")
    else {
        [...start, ...end].forEach(elem => {
            if (typeof elem !== "number") throw TypeError("privided coordinates are not of number type")
            if (elem < 0 || elem > 7 || !Number.isInteger(elem)) throw RangeError("provided coordinates are not integers from 0 to 7 inclusively")
        })
    }
    if (start[0] === end[0] && start[1] === end[1]) return "You are already at the target coordinate."

    
    function getNextSteps (a, b){
        let allNextSteps = []
        allNextSteps.push([a+1, b+2])
        allNextSteps.push([a+1, b-2])
        allNextSteps.push([a+2, b+1])
        allNextSteps.push([a+2, b-1])
        allNextSteps.push([a-1, b+2])
        allNextSteps.push([a-1, b-2])
        allNextSteps.push([a-2, b+1])
        allNextSteps.push([a-2, b-1])
        let possibleNextSteps = allNextSteps.filter(coord => {
            const [a,b] = coord
            if (!(a < 0 || a > 7 || b < 0 || b > 7)){
                return true
            }
            return false
        })

        return possibleNextSteps  
    }
    
    
    
    //Possible to make the queue a linked list instead, but it's more cumbersome and probabaly won't make that much of a difference in terms of performance for this specific problem. Implementation of a linked-list-based queue can be found in the binary search tree project I just finished, at the levelOrderForEach method.
    function innerKnightMoves (start, end, path = [start], pathsQueue = []) {
        const nextSteps = getNextSteps(start[0], start[1])
        for (let i = 0; i < nextSteps.length; i++) {
            const coord = nextSteps[i]
            const returnPath = [...path, coord]
            if (coord[0] === end[0] && coord[1] === end[1]){
                return returnPath
            } else {
                pathsQueue.push(returnPath)
                // const returnMoves = [...moves, coord]
                // //This is depth traversal... should be breadth.
                // knightMoves(coord, end, returnMoves)
            }            
        }
        // nextSteps.forEach(coord => {
        //     const returnPath = [...path, coord]
        //     if (coord[0] === end[0] && coord[1] === end[1]){
        //         return returnPath
        //     } else {
        //         pathsQueue.push(returnPath)
        //         // const returnMoves = [...moves, coord]
        //         // //This is depth traversal... should be breadth.
        //         // knightMoves(coord, end, returnMoves)
        //     }
        // })
        
        const nextPath = pathsQueue.shift()
        const nextCoord = nextPath.at(-1)
        
        return innerKnightMoves(nextCoord, end, nextPath, pathsQueue)
    }


    return innerKnightMoves(start, end)
}

console.log(knightMoves([3,3], [0,0]))