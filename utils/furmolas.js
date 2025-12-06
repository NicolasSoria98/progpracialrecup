async function capacidadBasica(processing, memory) {
    return processing * 0.6 + memory * 0.4;
}

async function rango(xp) {
    xpNecesaria = 50 + (rank^2 * 10);
    while(xp >= xpNecesaria) {
        rank++;
        xp = xp - xpNecesaria;
    }
    return rank;
}


async function modulesPower(modules) {
    return modules.filter(module => module.bonusType === 'attack').weight
    + 2 * modules.filter(module => module.bonusType === 'logic').weight;
}


async function stability(processing, memory) {
    return 100 - Math.abs(processing - memory) / 2;
}

async function rendimientoTotal(processing, memory, battery, xp, rank, modules) {
    capacidadBasi = capacidadBasica(processing, memory);
    return capacidaBasi
    + (rank * 10)
    + (battery * 0.5)
    + (xp / 10)
    + modulesPower(modules)
    + (stability(processing, memory) / 5);
}

async function resultadoDelDuelo(bot1, bot2, performance) {
    if(bot1.battery < 10 || bot2.battery < 10) {
        throw new Error('bateria insuficiente');
    }
    if(performance < 15) {
        return 30;
    }
    if(performance < 40) {
        return 60;
    }
    if(performance < 80) {
        return 90;
    }
    return 130;
}