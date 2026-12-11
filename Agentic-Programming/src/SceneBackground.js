export function drawBackground (scene)
{
    if (scene.textures.exists('background'))
    {
        return scene.add.image(512, 384, 'background');
    }

    return scene.add.rectangle(512, 384, 1024, 768, 0x028af8);
}
