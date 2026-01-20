scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairNorth, function (sprite, location) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava0, function (sprite, location) {
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.floorLight3)
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenEast, function (sprite, location) {
    game.showLongText("BRAVO TES RENTRE DANS LE DANJON", DialogLayout.Center)
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.floorLight3)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.chestOpen)
    info.changeScoreBy(20)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    info.setLife(4)
})
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . f f f f f . . . . . . 
    . . . . f e e e e e f . . . . . 
    . . . f d d d d d d e f . . . . 
    . . f d f f d d f f d f f . . . 
    . c d d 8 e e d d 8 d e d f . . 
    . c d c 8 d d d c 8 d e f f . . 
    . c d d 8 c c c d d d e f f f f 
    . . c d 8 d d d d d e f f b 2 f 
    . . . 8 8 8 d d e e f f f 2 2 f 
    . . . . f f f e e f e e e f f f 
    . . . . f 2 e e e e e e f f f . 
    . . . f e 2 e e e e f f f e f . 
    . . f f e 2 e e f f f f f e f . 
    . f b 2 f 2 e f b b f f f e f . 
    . f 2 2 f f f f 2 2 b f f f f . 
    . f f f f f f f f f f f f f . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.setCurrentTilemap(tilemap`niveau1`)
scene.cameraFollowSprite(mySprite)
