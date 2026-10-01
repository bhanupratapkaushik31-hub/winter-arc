import { DSATopic } from '@/types';

export const DSA_TOPICS_DATABASE: DSATopic[] = [
  {
    id: 'dsa-day-1',
    unit: 'Unit 1: Complexity & Arrays',
    name: 'Asymptotic Analysis & Array Traversal',
    difficulty: 'Easy',
    description: 'Master time and space complexity boundaries (O(1), O(log n), O(n), O(n log n)) and fundamental sequential array indexing.',
    conceptExplainer: 'An array stores elements in contiguous memory locations. Accessing an element at index i takes O(1) via base_address + i * element_size. Sequential scanning takes O(N) time and O(1) auxiliary space.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    leetcodeTitle: 'Two Sum',
    leetcodeNumber: 1,
    leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
    hint15Min: 'Brute force checks every pair (i, j) with two nested loops in O(N^2) time. Can we do this in a single pass?',
    hint30Min: 'As you inspect number x at index i, you need target - x. What data structure gives O(1) average lookup time for previously seen values?',
    approachHint: 'Use a hash map (unordered_map in C++) mapping value -> index. For each element x at index i, check if (target - x) exists in the map. If yes, return indices. Otherwise insert x into map.',
    solutionCode: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> numMap;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (numMap.count(complement)) {
                return {numMap[complement], i};
            }
            numMap[nums[i]] = i;
        }
        return {};
    }
};`,
    complexityAnalysis: 'Time Complexity: O(N) since each hash map lookup and insertion is O(1) on average. Space Complexity: O(N) to store up to N elements in the map.',
    visualizerType: 'array'
  },
  {
    id: 'dsa-day-2',
    unit: 'Unit 1: Searching',
    name: 'Binary Search Algorithm & Search Spaces',
    difficulty: 'Easy',
    description: 'Binary search exploits sorted monotonic order by repeatedly halving the search candidate interval.',
    conceptExplainer: 'Given a sorted array, compare target with middle element mid = low + (high - low) / 2. If target == arr[mid], return mid. If target < arr[mid], high = mid - 1. Else low = mid + 1.',
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    leetcodeTitle: 'Binary Search',
    leetcodeNumber: 704,
    leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
    hint15Min: 'Ensure your loop condition is low <= high to cover single-element windows.',
    hint30Min: 'Avoid integer overflow when computing middle index: use low + (high - low) / 2 instead of (low + high) / 2.',
    approachHint: 'Maintain bounds low and high. Compute mid safely. Shift bounds depending on whether nums[mid] is strictly less than or greater than target.',
    solutionCode: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int low = 0, high = nums.size() - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
};`,
    complexityAnalysis: 'Time Complexity: O(log N) because the search interval is cut in half at each iteration. Space Complexity: O(1) auxiliary iterative space.',
    visualizerType: 'binary_search'
  },
  {
    id: 'dsa-day-3',
    unit: 'Unit 2: Linked Lists',
    name: 'Singly Linked List Traversal & In-Place Reversal',
    difficulty: 'Easy',
    description: 'Pointers connect disjoint nodes in dynamic memory. In-place reversal rearranges pointers without extra memory.',
    conceptExplainer: 'To reverse a singly linked list in-place: maintain three pointers: prev (initially nullptr), curr (head), and nextNode. At each step, preserve nextNode = curr->next, point curr->next = prev, then slide prev = curr and curr = nextNode.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    leetcodeTitle: 'Reverse Linked List',
    leetcodeNumber: 206,
    leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    hint15Min: 'Before changing curr->next, store curr->next in a temporary pointer so you do not lose reference to the rest of the list.',
    hint30Min: 'Track three pointers: prev = nullptr, curr = head. Inside loop, nextNode = curr->next, curr->next = prev, prev = curr, curr = nextNode.',
    approachHint: 'Iterative 3-pointer slide. Terminate when curr becomes nullptr. Return prev as the new head.',
    solutionCode: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* nextTemp = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
};`,
    complexityAnalysis: 'Time: O(N) visits every node once. Space: O(1) in-place pointer swapping.',
    visualizerType: 'linked_list'
  },
  {
    id: 'dsa-day-4',
    unit: 'Unit 3: Stacks',
    name: 'Stack LIFO & Matching Parentheses',
    difficulty: 'Easy',
    description: 'Last-In First-Out (LIFO) structure used for matching nested symbols, expression parsing, and recursion runtime states.',
    conceptExplainer: 'A stack supports O(1) push and pop. For syntax validation, push opening brackets onto the stack. When closing bracket arrives, verify stack is non-empty and top matches the closing bracket.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    leetcodeTitle: 'Valid Parentheses',
    leetcodeNumber: 20,
    leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
    hint15Min: 'Every closing bracket must match the most recently opened unmatched bracket.',
    hint30Min: 'Use a stack of chars. Push for "(", "[", "{". For ")", "]", "}", pop and check compatibility.',
    approachHint: 'Scan characters: if opening bracket, push. If closing, verify stack is not empty and matches top. Finally check if stack is empty.',
    solutionCode: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                char top = st.top();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) {
                    return false;
                }
                st.pop();
            }
        }
        return st.empty();
    }
};`,
    complexityAnalysis: 'Time: O(N) where N is length of string. Space: O(N) worst case all opening brackets.',
    visualizerType: 'stack'
  },
  {
    id: 'dsa-day-5',
    unit: 'Unit 3: Queues',
    name: 'Queue FIFO & Sliding Window Deque',
    difficulty: 'Medium',
    description: 'First-In First-Out (FIFO) mechanics and double-ended queues for monotonic sliding window optimums.',
    conceptExplainer: 'A queue maintains order of arrival. A deque allows push and pop from both ends in O(1). A monotonic deque stores elements in descending order to answer range maximum queries in O(1) amortized.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(K)',
    leetcodeTitle: 'Sliding Window Maximum',
    leetcodeNumber: 239,
    leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
    hint15Min: 'Instead of re-finding maximum in O(K) for every window, can you eliminate elements that can never be maximum?',
    hint30Min: 'Maintain a deque storing indices. Remove indices that fall outside the window (index <= i - k). Pop from back while back element is smaller than incoming.',
    approachHint: 'Store indices in deque. Ensure values at indices are strictly decreasing. The front of deque is always the maximum of the current window.',
    solutionCode: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq;
        vector<int> result;
        for (int i = 0; i < nums.size(); ++i) {
            if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
            dq.push_back(i);
            if (i >= k - 1) result.push_back(nums[dq.front()]);
        }
        return result;
    }
};`,
    complexityAnalysis: 'Time: O(N) amortized because each element is pushed and popped at most once. Space: O(K) deque size.',
    visualizerType: 'queue'
  },
  {
    id: 'dsa-day-6',
    unit: 'Unit 4: Trees & BST',
    name: 'Binary Search Tree Operations & Validation',
    difficulty: 'Medium',
    description: 'Binary Search Trees enforce left_subtree < node < right_subtree for efficient logarithmic searches.',
    conceptExplainer: 'In a valid BST, every node in the left subtree has value strictly less than root, and every node in right subtree has value strictly greater than root. An inorder traversal of a BST yields strictly increasing order.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(H)',
    leetcodeTitle: 'Validate Binary Search Tree',
    leetcodeNumber: 98,
    leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/',
    hint15Min: 'It is not enough that left child < root < right child. All nodes in the left subtree must be less than root.',
    hint30Min: 'Pass down allowable bounds (low, high) to each recursive call. For root, low = -INF, high = +INF.',
    approachHint: 'Recursive helper validate(node, minBound, maxBound). Check minBound < node->val < maxBound, then recurse left with (minBound, node->val) and right with (node->val, maxBound). Use long long to avoid INT overflow.',
    solutionCode: `class Solution {
public:
    bool isValidBST(TreeNode* root) {
        return validate(root, LONG_MIN, LONG_MAX);
    }
private:
    bool validate(TreeNode* node, long long low, long long high) {
        if (!node) return true;
        if (node->val <= low || node->val >= high) return false;
        return validate(node->left, low, node->val) &&
               validate(node->right, node->val, high);
    }
};`,
    complexityAnalysis: 'Time: O(N) visits each tree node once. Space: O(H) where H is tree height for recursion stack.',
    visualizerType: 'bst'
  },
  {
    id: 'dsa-day-7',
    unit: 'Unit 5: Heaps & Priority Queues',
    name: 'Binary Heap Properties & Kth Element Selection',
    difficulty: 'Medium',
    description: 'Heaps guarantee rapid O(1) top element access and O(log K) insertion/deletion for top-K problems.',
    conceptExplainer: 'A min-heap has root <= children. To maintain the K largest elements across an incoming stream of N numbers, keep a min-heap of size K. If heap size exceeds K, pop the smallest. At the end, the top is the Kth largest.',
    timeComplexity: 'O(N log K)',
    spaceComplexity: 'O(K)',
    leetcodeTitle: 'Kth Largest Element in an Array',
    leetcodeNumber: 215,
    leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    hint15Min: 'Sorting takes O(N log N). Can you use a priority queue of size K to do it in O(N log K)?',
    hint30Min: 'In C++, std::priority_queue<int, vector<int>, greater<int>> creates a min-heap.',
    approachHint: 'Push elements into min-heap. When size > k, pop top. After visiting all N elements, top of min-heap is the Kth largest.',
    solutionCode: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> minHeap;
        for (int x : nums) {
            minHeap.push(x);
            if (minHeap.size() > k) {
                minHeap.pop();
            }
        }
        return minHeap.top();
    }
};`,
    complexityAnalysis: 'Time: O(N log K) since heap never exceeds size K. Space: O(K) heap storage.',
    visualizerType: 'heap'
  },
  {
    id: 'dsa-day-8',
    unit: 'Unit 6: Graph Algorithms',
    name: 'Dijkstra Single-Source Shortest Path',
    difficulty: 'Medium',
    description: 'Greedy exploration of weighted non-negative graphs to find optimal paths using a min-priority queue.',
    conceptExplainer: 'Initialize dist[src] = 0 and all other dist[v] = INF. Min-heap stores {dist, node}. Extract node with minimum distance, relax its outgoing edges (if dist[u] + weight < dist[v], update and push).',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E)',
    leetcodeTitle: 'Network Delay Time',
    leetcodeNumber: 743,
    leetcodeUrl: 'https://leetcode.com/problems/network-delay-time/',
    hint15Min: 'Model signals reaching nodes as shortest paths from node k to all other nodes.',
    hint30Min: 'Use Dijkstra with a min-priority queue storing {time_so_far, node}.',
    approachHint: 'Build adjacency list. Run Dijkstra from k. If any node distance remains INF, return -1. Otherwise return maximum distance among all nodes.',
    solutionCode: `class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<vector<pair<int, int>>> adj(n + 1);
        for (auto& t : times) {
            adj[t[0]].push_back({t[1], t[2]});
        }
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
        vector<int> dist(n + 1, 1e9);
        dist[k] = 0;
        pq.push({0, k});
        while (!pq.empty()) {
            auto [d, u] = pq.top();
            pq.pop();
            if (d > dist[u]) continue;
            for (auto& [v, w] : adj[u]) {
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    pq.push({dist[v], v});
                }
            }
        }
        int maxTime = 0;
        for (int i = 1; i <= n; ++i) {
            if (dist[i] == 1e9) return -1;
            maxTime = max(maxTime, dist[i]);
        }
        return maxTime;
    }
};`,
    complexityAnalysis: 'Time: O(E log V) with binary heap. Space: O(V + E) for adjacency list and distance array.',
    visualizerType: 'dijkstra'
  }
];

export const CPP_DAILY_CURRICULUM = [
  { day: 1, topic: 'C++ Foundations, Memory Model & Standard I/O Streams', syllabusRef: 'CSE202 Unit 1', exercise: 'Write a program demonstrating std::cin.tie(nullptr), memory address printing with &x, and data type sizes.' },
  { day: 2, topic: 'Classes, Objects, and Encapsulation with Access Specifiers', syllabusRef: 'CSE202 Unit 1', exercise: 'Implement a BankAccount class with private balances and audited deposit/withdraw member functions.' },
  { day: 3, topic: 'Function Overloading, Default Arguments & Inline Optimizations', syllabusRef: 'CSE202 Unit 1', exercise: 'Overload calculateArea() for rectangles, circles, and triangles with inline expansion.' },
  { day: 4, topic: 'Friend Functions & Friend Classes for Controlled Access', syllabusRef: 'CSE202 Unit 1', exercise: 'Design a Matrix class and a friend function multiply() accessing private row/col buffers.' },
  { day: 5, topic: 'References vs Value Semantics vs Const L-Value References', syllabusRef: 'CSE202 Unit 1', exercise: 'Implement swapByReference and a const ref inspect function ensuring zero-copy pass.' },
  { day: 6, topic: 'Pointers, Pointer Arithmetic & Array Indexing Equivalence', syllabusRef: 'CSE202 Unit 2', exercise: 'Traverse an array strictly using *(ptr + i) and calculate offset memory jumps.' },
  { day: 7, topic: 'Dynamic Memory Allocation (new, delete, delete[]) & Leak Auditing', syllabusRef: 'CSE202 Unit 2', exercise: 'Allocate dynamic 2D array, populate values, and cleanly deallocate row-by-row.' },
  { day: 8, topic: 'Call Stack Dynamics & Tail Recursion in C++', syllabusRef: 'CSE202 Unit 2', exercise: 'Write recursive Fibonacci vs Tail-recursive helper and analyze stack frame growth.' },
  { day: 9, topic: 'C-Strings vs std::string: Small String Optimization (SSO)', syllabusRef: 'CSE202 Unit 2', exercise: 'Compare strlen/strcpy with std::string methods and inspect sizeof(std::string).' },
  { day: 10, topic: 'File I/O Streams (std::ifstream, std::ofstream, binary modes)', syllabusRef: 'CSE202 Unit 2', exercise: 'Serialize an object struct to binary file and deserialize back without data loss.' },
  { day: 11, topic: 'Constructors: Default, Parameterized, and Copy Constructor', syllabusRef: 'CSE202 Unit 3', exercise: 'Create DynamicArray class with explicit copy constructor performing deep copy.' },
  { day: 12, topic: 'The Rule of Three: Destructor, Copy Constructor, Copy Assignment', syllabusRef: 'CSE202 Unit 3', exercise: 'Implement operator= with copy-and-swap idiom to ensure strong exception safety.' },
  { day: 13, topic: 'Operator Overloading: Arithmetic (+, -) & Relational (<, ==)', syllabusRef: 'CSE202 Unit 3', exercise: 'Overload + and == for a ComplexNumber class and test with chained expressions.' },
  { day: 14, topic: 'Stream Insertion (<<) & Extraction (>>) Overloading', syllabusRef: 'CSE202 Unit 3', exercise: 'Overload << and >> for a Vector3D class to enable direct cin >> v >> cout << v;' },
];
