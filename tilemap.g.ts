// Code généré automatiquement. Ne pas modifier.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "niveau1":
            case "niveau1":return tiles.createTilemap(hex`110010000e0909090913150e0e09090909090917100904050909040b0b0b0b051414140e1414090206090e020c0c0c0c060e0e09090e110e02060909020c0c0c0c061414091414140902060909020c0c0c0c060e0e0e0909110902060e09020d0d0d0d080e14141414140902060909020a090e09090f0e090911110902060909020909090e090f09090e1111090206090902090e0909090f09090e11120e0206090e020b0b0b0b05090e090e11110902070909020c0c0c0c06090e090e09120902070909020c0c0c0c060e0e090909120902070909020d0d0d0d08090909090e120902070e09020e0909090e0f0e0e0909120e0207090e0209090e09090f0909090912010308090a030a0e090e090f0909090e16`, img`
. . . . . . . . . . . . . . . . . 
. 2 2 . . 2 2 2 2 2 2 . . . . . . 
. 2 2 . . 2 . . . . 2 . . . . . . 
. 2 2 . . 2 . . . . 2 . . . . . . 
. 2 2 . . 2 . . . . 2 . . . . . . 
. 2 2 . . 2 2 2 2 2 2 . . . . . . 
. 2 2 . . 2 . . . . . . . . . . . 
. 2 2 . . 2 . . . . . . . . . . . 
. 2 2 . . 2 . . . . . . . . . . . 
. 2 2 . . 2 2 2 2 2 2 . . . . . . 
. 2 2 . . 2 . . . . 2 . . . . . . 
. 2 2 . . 2 . . . . 2 . . . . . . 
. 2 2 . . 2 2 2 2 2 2 . . . . . . 
. 2 2 . . 2 . . . . . . . . . . . 
. 2 2 . . 2 . . . . . . . . . . . 
. 2 2 . . 2 . . . . . . . . . . . 
`, [myTiles.transparency16,sprites.dungeon.stairSouth,sprites.dungeon.purpleOuterWest1,sprites.dungeon.purpleOuterSouthEast,sprites.dungeon.purpleOuterNorthWest,sprites.dungeon.purpleOuterNorthEast,sprites.dungeon.purpleOuterEast0,sprites.dungeon.purpleOuterEast1,sprites.dungeon.purpleOuterSouthWest,sprites.dungeon.floorLight4,sprites.dungeon.chestClosed,sprites.dungeon.purpleOuterNorth1,sprites.dungeon.collectibleInsignia,sprites.dungeon.purpleOuterSouth1,sprites.dungeon.floorLightMoss,sprites.dungeon.floorMixed,sprites.dungeon.chestOpen,sprites.dungeon.floorLight1,sprites.dungeon.floorLight0,sprites.dungeon.doorOpenEast,sprites.dungeon.hazardLava0,sprites.dungeon.floorLight3,sprites.dungeon.stairNorth,sprites.dungeon.collectibleRedCrystal], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Code généré automatiquement. Ne pas modifier.
