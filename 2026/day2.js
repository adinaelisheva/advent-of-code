const test1 = 'obbvb';
const test2 = 'roygbv';
const test3 = 'vbgyor';
const test4 = 'vvvvvv';

// Part 2
const test5 = 'rybryb';
const test6 = 'vrvbvg';
const test7 = 'groovyyoyo';
const test8 = 'roygbvroygbvroygbv';

const real = 'ryoogvrrgrygvryorrvvyvrogrovvvvvooooggyoorvyrygvyyooggrroororyrorrryooyyvvrovgvyogyvvrvoyorvvrygoryorogoyoyvoogrrrrgyrrorogrovorvoorvoooyggoyrrorovgorgvyyrooyrovyvgggyyooggorrrooorryvyyororrryovrooyrorvooogvyvorygvryyyrrygyrvorogrogorooogvyvyoryvvvryyrvoovvoyrrgrryyyoorrooyoryovoogryvoyrrorgyvoyvoogovoyvroooyyrooyyrrooooryyyvoyryorrgrrrryrrroorgrorryyrovorvgroogogovvovoyogyoyvyvrovgyyovyoogorovovorrogyorrogrvryrvogvyyrgvgrrvgvggoyryrovyroovrroyorgooovroyvgggrrvvvrggorvygogovygrrgogroyygooooyvvggyovorgyovrryrgrrroooyrggovroroorrooyrororrvgogoogyrgoovyrorogroovovoogorgyyyrvooyrgrogooyrvgrvyvrvorogoroogyrroyvrovyoyvyoryorvooorgorvgroryoorvgogyvogrovvovoyovooyoovroyyorrorrrrororvrorrrvoooooyyrrrrvrvrrgrvroovgvrovgooyvoororoovgrvyrgrgryyyvvvrovyoooogroooyvoorrygryrvrrvgvvvryrgorgrooogoyoyoovvyrogygyrvrvrygorogroovovorvyoovgrvgogovryvoogoyogovvrogorroorvyrrvggggogyvvyvvoorrorrvooovyvogggggyyroorgoovrvrvorrryvoooyrrgorovyrvgyyooyrooyrvgvyyyrorvvoryroryrgooooororyyroooyoryryrroyoryyg';
const input = real;

const letters = 'roygbv';

// Solution for part 1
let robot = 0;
let traveled = 0;
function moveAndGetDistanceTo(c) {
    const goal = letters.indexOf(c);
    if (goal <= robot) {
        robot -= 6;
    }
    const ret = (goal - robot);
    robot = goal;
    return ret;
}
for (const c of input) {
    traveled += moveAndGetDistanceTo(c);
}
console.log(`Part 1 - Robot traveled ${traveled} distance`);

// Solution for part 2
function countLetters(s,l) { return s.split(l).length - 1; }
const bestOrder = 'rvbgyo';
robot = 0;
traveled = 0;
for (const c of bestOrder) {
    const numC = countLetters(input, c);
    if (!numC) { continue; }
    traveled += moveAndGetDistanceTo(c);   
    if (numC > 1) {
        traveled += ((numC - 1) * 6);
    }
}
console.log(`Part 2 - Robot traveled ${traveled} distance`);