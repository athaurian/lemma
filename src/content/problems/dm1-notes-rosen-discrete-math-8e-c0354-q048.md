---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q048"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 48
question_label: "48*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Exercise 47
    id: dm1-notes-rosen-discrete-math-8e-c0354-q047

---

## Problem

Use mathematical induction to prove that the algorithm you devised in Exercise 47 produces an optimal solution, that is, that it uses the fewest towers possible to provide cellular service to all buildings.

## Hint

Exchange argument plus induction on the number of buildings left: the first greedy tower can replace the first tower of any optimal solution without losing coverage.

## Solution

Let the positions be sorted, $x_1 \le \cdots \le x_d$. The greedy algorithm of Exercise 47 places its first tower at $x_1 + 1$, covering every building in $[x_1, x_1+2]$, and then proceeds greedily on the remaining buildings. Prove by induction on $d$ that greedy uses the minimum number of towers.

**Basis step ($d \le 1$).** One building needs at least one tower and greedy uses one. For $d = 0$ no tower is needed.

**Inductive step.** Assume greedy is optimal for every instance with fewer than $d$ buildings, and consider $d$ buildings. Let $T$ be an optimal set of towers. Some tower $t \in T$ covers $x_1$, so its position is at most $x_1 + 1$. Replace $t$ by a tower at $x_1 + 1$: this covers all buildings in $[x_1, x_1+2]$, and in particular every building that $t$ covered, because those lie in $[x_1, t+1] \subseteq [x_1, x_1+2]$. The modified $T$ is still optimal and contains the first greedy tower. Removing all buildings covered by it leaves an instance on which greedy is optimal by the inductive hypothesis, so greedy's total, one plus that optimum, equals $|T|$.

**Conclusion.** By induction, the greedy algorithm uses the fewest towers for every $d$.
