window.RecallTesting = (() => {
const bank={
  "[\"What is photosynthesis?\",\"The process by which plants convert sunlight, water, and carbon dioxide into glucose and oxygen.\"]": [
    "The process by which plants break down glucose to release energy.",
    "The movement of water from plant roots into the atmosphere.",
    "The conversion of atmospheric nitrogen into compounds plants can use."
  ],
  "[\"What is the function of mitochondria?\",\"To produce ATP, the main energy source for the cell, through cellular respiration.\"]": [
    "To store hereditary information and direct protein synthesis.",
    "To modify and package proteins for transport out of the cell.",
    "To break down cellular waste using digestive enzymes."
  ],
  "[\"What is DNA?\",\"Deoxyribonucleic acid: the molecule that carries genetic information in living organisms.\"]": [
    "Ribonucleic acid: the molecule that carries instructions from DNA to ribosomes.",
    "A protein that speeds up chemical reactions in living organisms.",
    "A lipid molecule that forms the main barrier of cell membranes."
  ],
  "[\"What is the basic unit of life?\",\"The cell.\"]": [
    "The tissue.",
    "The organ.",
    "The organ system."
  ],
  "[\"What is osmosis?\",\"The movement of water across a selectively permeable membrane from lower to higher solute concentration.\"]": [
    "The movement of solute across a membrane from higher to lower solute concentration.",
    "The movement of water across a membrane from higher to lower solute concentration.",
    "The movement of water against its concentration gradient using ATP."
  ],
  "[\"What is natural selection?\",\"The process in which organisms with advantageous inherited traits are more likely to survive and reproduce.\"]": [
    "Individuals develop useful inherited traits because they need them to survive.",
    "All inherited traits become more common at the same rate across generations.",
    "Organisms pass on every characteristic they acquire during their lifetime."
  ],
  "[\"What does the : int mean in def add(a: int, b: int) -> int?\",\"It declares that the parameters a and b are expected to be of type int\"]": [
    "It converts a and b to integers before running the function.",
    "It requires the return value to be an integer but says nothing about a and b.",
    "It makes Python reject non-integer arguments automatically at runtime."
  ],
  "[\"What does the -> int mean in def add(a: int, b: int) -> int?\",\"It declares that the function returns a value of type int\"]": [
    "It converts the returned value to an integer automatically.",
    "It requires the function to receive exactly one integer argument.",
    "It declares that the function returns the int class itself."
  ],
  "[\"What will happen at runtime if you call add(3.14, 7.00) given the type hints in def add(a: int, b: int) -> int?\",\"No error will occur, and the function will return 10.14 as a float, ignoring the type hints\"]": [
    "A TypeError is raised before the function body runs because the arguments are floats.",
    "The arguments are converted to integers and the function returns 10.",
    "The sum is computed and automatically converted to the integer 10."
  ],
  "[\"What type hint declares that numbers should be a list of floats?\",\"list[float]\"]": [
    "list[int]",
    "tuple[float, ...]",
    "set[float]"
  ],
  "[\"What is a downside of typing a parameter as list[float] if the function only iterates over it?\",\"It rejects other valid finite collections like tuples or sets\"]": [
    "It forces every element to be converted to float at runtime.",
    "It prevents the function from iterating over list elements.",
    "It requires the function to return a list of floats."
  ],
  "[\"Which collections.abc type is appropriate for \\\"any finite collection of items\\\"?\",\"Collection\"]": [
    "Sequence",
    "Iterator",
    "Callable"
  ],
  "[\"What does the type hint Collection[float] mean?\",\"Any finite collection (list, set, tuple, etc.) whose elements are floats\"]": [
    "Only a list whose elements are floats.",
    "A collection with exactly one floating-point element.",
    "Any finite collection that is automatically converted to floats at runtime."
  ],
  "[\"What does the type hint int | str mean?\",\"A value that is either an int or a str\"]": [
    "A value that must be an int and a str at the same time.",
    "A tuple containing one int and one str.",
    "A value that is automatically converted from int to str."
  ],
  "[\"What is the term for a type hint like int | str?\",\"A type union\"]": [
    "A type intersection",
    "A type alias",
    "A type constraint"
  ],
  "[\"What type hint would you use for an optional argument (i.e., one that can be an int or None)?\",\"int | None\"]": [
    "int | str",
    "int | bool",
    "list[int]"
  ],
  "[\"What does the syntax def maximum[T](items: Collection[T]) -> T introduce?\",\"A type variable T, making maximum a generic function over the element type\"]": [
    "A fixed type T that must always be int.",
    "A runtime conversion that changes every item into T.",
    "A requirement that items contain exactly one element of type T."
  ],
  "[\"What filename prefix does pytest use to discover test files?\",\"test_\"]": [
    "tests_",
    "check_",
    "spec_"
  ],
  "[\"What function-name prefix does pytest use to discover test functions within a test file?\",\"test_\"]": [
    "check_",
    "verify_",
    "spec_"
  ],
  "[\"What Python keyword is used inside a test function to check that a condition holds?\",\"assert\"]": [
    "check",
    "verify",
    "expect"
  ],
  "[\"What does TDD stand for?\",\"Test-driven development\"]": [
    "Test-defined development",
    "Type-driven development",
    "Test-debug deployment"
  ],
  "[\"After seeing a test fail (red) in TDD, what is the next step?\",\"Write the minimum code needed to make the test pass\"]": [
    "Refactor the implementation before making the test pass.",
    "Delete the failing test so the suite becomes green.",
    "Write the complete production implementation before rerunning the test."
  ],
  "[\"Should tests check the output of a function or its internal implementation?\",\"The output of the function\"]": [
    "The exact local variable names used inside the function.",
    "The sequence of internal helper calls in every implementation.",
    "The source-code formatting inside the function."
  ],
  "[\"Why should you avoid == to compare floats in tests?\",\"Floating-point arithmetic produces small rounding errors that can make mathematically equal values compare unequal\"]": [
    "Python does not support equality comparisons between two floats.",
    "The == operator always compares float memory addresses.",
    "Every float comparison returns False regardless of the values."
  ],
  "[\"What does pytest.raises(TypeError) do when used in a with block?\",\"Asserts that the code inside the block raises a TypeError\"]": [
    "Asserts that the code inside the block does not raise any exceptions.",
    "Converts every exception raised inside the block into a TypeError.",
    "Suppresses every exception inside the block without checking its type."
  ],
  "[\"What command opens a Marimo notebook for editing?\",\"marimo edit <notebook>.\"]": [
    "marimo run <notebook>.",
    "marimo export html <notebook>.",
    "marimo new <notebook>."
  ]
};
const key=card=>JSON.stringify([card.q,card.a]);
function options(card,shuffle){const wrong=bank[key(card)];return wrong&&wrong.length===3?shuffle([card.a,...wrong]):null}
function priority(record){if(!record)return 1;if(!record.correct&&record.confidence==='confident')return 5;if(!record.correct)return 4;if(record.confidence==='guessing')return 3;if(record.confidence==='somewhat')return 2;return 0}
function summarize(results){return {correct:results.filter(r=>r.correct).length,confidentWrong:results.filter(r=>!r.correct&&r.confidence==='confident').length,uncertainRight:results.filter(r=>r.correct&&r.confidence!=='confident').length}}
return {key,options,priority,summarize};

})();
