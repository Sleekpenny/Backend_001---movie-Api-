import { prisma } from "../config/db.js";

const addToWatchList = async (req, res) => {
    const { movieId, status, rating, notes  } = req.body;

   const addMovie = await prisma.movie.findUnique({
        where: {id: movieId }
    })

    if(!addMovie) {
        return res.status(404).json({
            error:"Movie not found"
        })
    }

    const existingInWatchList = await prisma.watchListItem.findUnique({
        where: { userId_movieId: {
            userId: req.user.id,
            movieId: movieId 
        }}
    });

    if (existingInWatchList) {
        return res.status(400).json({
            error:"Movie already in the watchlist"
        })
    }

    const watchListItem = await prisma.watchListItem.create({
        data:{
            userId: req.user.id,
            movieId,
            status: status || "PLANNED",
            rating,
            notes
        }
    });

    res.status(201).json({
        status:"success",
        message:"Added movie to watchList successfully",
        data: {
            watchListItem
        }
    })
}

const removeMovieFromWatchList = async (req, res) => {
    const watchListItem = await prisma.watchListItem.findUnique({
        where: {id: req.params.id}
    })

    if (!watchListItem) {
        return res.status(404).json({
            error:"Watchlist item not found"
        })
    }

    if (watchListItem.userId !== req.user.id) {
        return res.status(403).json({
            error:"User not authorized to perform this operation"
        })
    }

    await prisma.watchListItem.delete({
        where:{id: req.params.id }
    });

    res.json({
        status: "success",
        message: "Movie removed watchlist"
    });
}

const updateMovieInWatchList = async (req, res) =>{
    const { status, rating, notes } = req.body;
    
    const watchListItem = await prisma.watchListItem.findUnique({
        where: {id: req.params.id}
    });

    if (!watchListItem) {
        return res.status(404).json({
            error: "Watchlist Item not found"
        })
    };

    if (watchListItem.userId !== req.user.id) {
        return res.status(403).json({
            error:"User not authorized to perform this operation"
        })
    }

    const updateData = {};
    if (status !== undefined) updateData.status = status.toUpperCase();
    if (rating !== undefined) updateData.rating = rating
    if (notes !== undefined)  updateData.notes = notes;

    await prisma.watchListItem.update({
        where:{id: req.params.id},
        data: updateData
    });

    res.status(200).json({
        status:"success",
        data:{
            watchListItem: updateData
        }
    })
}

export { addToWatchList, removeMovieFromWatchList, updateMovieInWatchList };