---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q43"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 64
question_label: "64"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q43.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In an old puzzle attributed to Alcuin of York (735–804), a farmer needs to carry a wolf, a goat, and a cabbage across a river. The farmer only has a small boat, which can carry the farmer and only one object (an animal or a vegetable). He can cross the river repeatedly. However, if the farmer is on the other shore, the wolf will eat the goat, and, similarly, the goat will eat the cabbage. We can describe each state by listing what is on each shore. For example, we can use the pair (FG, WC) for the state where the farmer and goat are on the first shore and the wolf and cabbage are on the other shore. [The symbol $\emptyset$ is used when nothing is on a shore, so that (FWGC, $\emptyset$) is the initial state.]

a) Find all allowable states of the puzzle, where neither the wolf and the goat nor the goat and the cabbage are left on the same shore without the farmer.

b) Construct a graph such that each vertex of this graph represents an allowable state and the vertices representing two allowable states are connected by an edge if it is possible to move from one state to the other using one trip of the boat.

c) Explain why finding a path from the vertex representing (FWGC, $\emptyset$) to the vertex representing ($\emptyset$, FWGC) solves the puzzle.

d) Find two different solutions of the puzzle, each using seven crossings.

e) Suppose that the farmer must pay a toll of one dollar whenever he crosses the river with an animal. Which solution of the puzzle should the farmer use to pay the least total toll?

## Hint

List the states where the shore without the farmer never holds wolf with goat or goat with cabbage, then move one item at a time. The first trip must take the goat.

## Solution

a) Writing a state as $(F, W, G, C)$ with $1$ meaning "on the starting shore", the allowable states are the ten where the shore without the farmer does not contain both the wolf and the goat nor both the goat and the cabbage:
$$(1,1,1,1),\ (0,1,0,1),\ (1,1,0,1),\ (1,0,1,1),\ (0,0,1,0),\ (0,0,0,1),\ (1,0,1,0),\ (1,0,0,0),\ (0,1,0,0),\ (0,0,0,0).$$
In the $(\text{first shore}, \text{second shore})$ notation these are $(FWGC, \emptyset)$, $(WC, FG)$, $(WGC, F)$, $(FWC, G)$, $(F G, WC)$, $(W, FGC)$, $(FC, WG)$, $(C, FWG)$, $(G, FWC)$, $(\emptyset, FWGC)$.

b) Join two allowable states whenever they differ exactly in the position of the farmer and one other item, i.e. one boat trip with or without a passenger.

c) Every trip of the boat is an edge of this graph, so a path from $(FWGC, \emptyset)$ to $(\emptyset, FWGC)$ is exactly a sequence of legal crossings that moves everyone to the second shore.

d) Both shortest solutions use seven crossings:
$$(FWGC, \emptyset) \to (WC, FG) \to (WGC, F) \to (W, FGC) \to (WG, FC) \to (G, FWC) \to (FG, WC) \to (\emptyset, FWGC)$$
(take the goat over, return alone, take the wolf, bring the goat back, take the cabbage, return alone, take the goat), and the same with wolf and cabbage exchanged (take the cabbage on the third crossing).

e) Each solution moves the goat three times and the wolf and cabbage once each, so the toll is $1+1+1+1+1 = 5$ dollars in both cases. The two shortest solutions tie, and no solution can pay less because every animal must cross and the goat must cross, return and cross again.

## Verification Note

The script below enumerates the state graph: it confirms 10 allowable states, a shortest solution of 7 crossings, exactly 2 shortest solutions, both with a toll of 5.
