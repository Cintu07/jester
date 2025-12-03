import { Classifier } from '../classifier';
import { NPCEngine } from '../npcEngine';
import { Persona } from '../types';

function assert(condition: boolean, message: string) {
    if (!condition) {
        console.error(`❌ FAILED: ${message}`);
        process.exit(1);
    } else {
        console.log(`✅ PASSED: ${message}`);
    }
}

console.log('🧪 Starting Unit Tests...');

// Test Classifier
const classifier = new Classifier();

console.log('\nTesting Classifier...');

const nullError = "TypeError: Cannot read property 'foo' of undefined";
const classifiedNull = classifier.classify(nullError, 'error');
assert(classifiedNull.category === 'null_undefined', 'Should classify null error correctly');
assert(classifiedNull.extractedDetails.property === 'foo', 'Should extract property name');

const syntaxError = "SyntaxError: Unexpected token }";
const classifiedSyntax = classifier.classify(syntaxError, 'error');
assert(classifiedSyntax.category === 'syntax_error', 'Should classify syntax error correctly');

const httpError = "Request failed with status code 404";
const classifiedHttp = classifier.classify(httpError, 'error');
assert(classifiedHttp.category === 'http_4xx', 'Should classify HTTP 404 correctly');
assert(classifiedHttp.extractedDetails.statusCode === 404, 'Should extract status code');

// Test NPC Engine
const npcEngine = new NPCEngine();

console.log('\nTesting NPC Engine...');

const personas: Persona[] = ['gremlin', 'mentor', 'robot'];

personas.forEach(persona => {
    const response = npcEngine.generateResponse(classifiedNull, persona, 1);
    assert(!!response.commentary, `${persona} should generate commentary`);
    assert(!!response.emoji, `${persona} should have an emoji`);
    console.log(`   ${response.emoji} [${persona}]: ${response.commentary}`);
});

// Test Roast Levels
const mildResponse = npcEngine.generateResponse(classifiedNull, 'gremlin', 0);
const spicyResponse = npcEngine.generateResponse(classifiedNull, 'gremlin', 3);

// Note: This is a loose check since random selection is involved, 
// but we ensure it returns *something* valid.
assert(!!mildResponse.commentary, 'Mild roast should exist');
assert(!!spicyResponse.commentary, 'Spicy roast should exist');

console.log('\n🎉 All unit tests passed!');
