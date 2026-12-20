/* "Related in this portal": one data table, one renderer.
   A page opts in with <div id="portal-related"></div> before its footer include
   and <script src="…/js/portal.js"></script>. The page is found by file name. */
(function () {
  'use strict';
  var P = {
    context:   ['Context hub', '/html/context-hub.html'],
    harness:   ['Harness hub', '/html/harness-hub.html'],
    eval:      ['Evaluation hub', '/html/evaluation-hub.html'],
    ce:        ['Context Engineering', '/html/context-engineering.html'],
    onto:      ['Ontology', '/html/ontology.html'],
    curate:    ['Curating Context', '/html/context-curation.html'],
    papers:    ['Papers', '/html/papers.html'],
    heng:      ['Harness Engineering', '/html/harness-engineering.html'],
    patterns:  ['Agent Patterns', '/html/agent-patterns.html'],
    lab:       ['Harness Lab walkthrough', '/html/harness-lab.html'],
    mcp:       ['MCP', '/html/mcp.html'],
    testing:   ['Agent Testing', '/html/agent-testing.html'],
    phil:      ['Agentic Philosophy', '/html/agentic-philosophy.html'],
    bench:     ['Benchmarks', '/html/benchmarks.html'],
    journey:   ['Agentic Journey Map', '/hd/agent-journey-map.html'],
    field:     ['Field Intelligence', '/hd/index.html'],
    roots:     ['Roots hub', '/html/roots.html'],
    java:      ['Java', '/html/java.html'], scala: ['Scala', '/html/scala.html'], jvm: ['JVM Ecosystem', '/html/jvm.html'],
    algo:      ['Algorithms', '/html/algo.html'], spark: ['Spark', '/html/spark.html'], dbx: ['Databricks', '/html/databricks.html'],
    bigdata:   ['Big Data', '/html/bigdata.html'], hive: ['Hive', '/html/hive.html'], aws: ['AWS', '/html/aws.html'],
    dbc:       ['DB Commands', '/html/db-commands.html'], design: ['Software Architecture', '/html/design.html'],
    devops:    ['DevOps', '/html/devops.html'], sec: ['Security', '/html/security.html'], web: ['Web', '/html/web.html']
  };
  /* page slug -> [[key, why], ...] */
  var R = {
    'java': [['roots', 'All the older engineering notes'], ['jvm', 'HotSpot and GC tuning'], ['scala', 'Cheatsheets and specs'], ['design', 'Principles and patterns']],
    'scala': [['roots', 'All the older engineering notes'], ['java', 'Threads and the JDK'], ['jvm', 'HotSpot and GC tuning'], ['spark', 'Cluster, tuning, streaming']],
    'jvm': [['roots', 'All the older engineering notes'], ['java', 'Threads and the JDK'], ['scala', 'Cheatsheets and specs'], ['design', 'Principles and patterns']],
    'algo': [['roots', 'All the older engineering notes'], ['java', 'Threads and the JDK'], ['design', 'Principles and patterns'], ['bigdata', 'MapReduce and reliability']],
    'cpu': [['roots', 'All the older engineering notes'], ['java', 'Threads and the JDK'], ['jvm', 'HotSpot and GC tuning'], ['algo', 'Big O and data structures']],
    'databricks': [['roots', 'All the older engineering notes'], ['spark', 'Cluster, tuning, streaming'], ['dbc', 'Cleaning recipes'], ['ce', 'Semantic layer on Databricks and others']],
    'spark': [['roots', 'All the older engineering notes'], ['dbx', 'Spark SQL, medallion'], ['bigdata', 'MapReduce and reliability'], ['hive', 'Beeline and setup']],
    'bigdata': [['roots', 'All the older engineering notes'], ['spark', 'Cluster, tuning, streaming'], ['hive', 'Beeline and setup'], ['aws', 'Cloud services']],
    'hive': [['roots', 'All the older engineering notes'], ['spark', 'Cluster, tuning, streaming'], ['bigdata', 'MapReduce and reliability'], ['dbc', 'Cleaning recipes']],
    'aws': [['roots', 'All the older engineering notes'], ['dbx', 'Spark SQL, medallion'], ['devops', 'Unix and shell'], ['sec', 'Keys and certificates']],
    'db-commands': [['roots', 'All the older engineering notes'], ['dbx', 'Spark SQL, medallion'], ['spark', 'Cluster, tuning, streaming'], ['hive', 'Beeline and setup']],
    'design': [['roots', 'All the older engineering notes'], ['java', 'Threads and the JDK'], ['jvm', 'HotSpot and GC tuning'], ['heng', 'The layered view for agents']],
    'strategy': [['roots', 'All the older engineering notes'], ['design', 'Principles and patterns'], ['devops', 'Unix and shell'], ['sec', 'Keys and certificates']],
    'devops': [['roots', 'All the older engineering notes'], ['aws', 'Cloud services'], ['sec', 'Keys and certificates'], ['web', 'Frameworks, REST']],
    'security': [['roots', 'All the older engineering notes'], ['devops', 'Unix and shell'], ['web', 'Frameworks, REST'], ['aws', 'Cloud services']],
    'web': [['roots', 'All the older engineering notes'], ['java', 'Threads and the JDK'], ['design', 'Principles and patterns'], ['sec', 'Keys and certificates']],
    'dest': [['roots', 'All the older engineering notes'], ['sec', 'Keys and certificates'], ['bigdata', 'MapReduce and reliability']],
    'domain': [['roots', 'All the older engineering notes'], ['bigdata', 'MapReduce and reliability'], ['dbx', 'Spark SQL, medallion']],
    'refer': [['roots', 'All the older engineering notes'], ['aws', 'Cloud services'], ['design', 'Principles and patterns']],
    'context-curation':    [['context', 'Pillar overview'], ['ce', 'Semantic layer vs context layer'], ['onto', 'OWL and SHACL, the formal layer'], ['testing', 'Regression tests for definition changes'], ['heng', 'Principle 6: encode business meaning explicitly']],
    'context-engineering': [['context', 'Pillar overview'], ['onto', 'The formal layer behind it'], ['curate', 'Who owns a definition, and how it changes'], ['heng', 'Working context: principles 1 to 6, layer L5'], ['testing', 'How data agents are tested'], ['field', 'The practice built on it']],
    'ontology':            [['context', 'Pillar overview'], ['ce', 'Semantic layer vs context layer'], ['curate', 'Governing ontology changes'], ['papers', 'Ontology and KG reading'], ['testing', 'Ontology-derived tests'], ['field', 'The practice built on it']],
    'papers':              [['context', 'Context pillar'], ['eval', 'Evaluation pillar'], ['onto', 'Ontology'], ['testing', 'Agent assurance']],
    'agent-testing':       [['eval', 'Pillar overview'], ['phil', 'Quality and cost as the two axes'], ['bench', 'Public benchmarks'], ['heng', 'Layer L8 of the architecture'], ['ce', 'The 9-rung accuracy ladder'], ['curate', 'Regression tests for definition changes']],
    'agentic-philosophy':  [['eval', 'Pillar overview'], ['testing', 'How you prove it works'], ['bench', 'Public benchmarks'], ['heng', 'Build and Measure tab'], ['lab', 'Lab walkthrough']],
    'benchmarks':          [['eval', 'Pillar overview'], ['phil', 'The six dimensions'], ['testing', 'Frameworks and standards'], ['ce', 'Context failures'], ['heng', 'Execution failures']],
    'harness-engineering': [['harness', 'Pillar overview'], ['patterns', 'The full pattern catalogue'], ['lab', 'Hands-on walkthrough'], ['eval', 'How each layer is measured'], ['ce', 'What the agent knows'], ['journey', 'The customer journey']],
    'agent-patterns':      [['harness', 'Pillar overview'], ['heng', 'Patterns mapped to layers'], ['lab', 'Runnable examples'], ['phil', 'Benchmark-first rule']],
    'harness-lab':         [['harness', 'Pillar overview'], ['heng', 'Live status of every example'], ['mcp', 'MCP in depth'], ['patterns', 'Pattern catalogue'], ['eval', 'Evaluation pillar']],
    'mcp':                 [['harness', 'Pillar overview'], ['heng', 'Extensibility foundation'], ['lab', 'S3 walkthrough'], ['patterns', 'Pattern catalogue']],
    'llm':                 [['harness', 'Pillar overview'], ['heng', 'Model integration foundation'], ['eval', 'Evaluation pillar']],
    'posts':               [['harness', 'Pillar overview'], ['context', 'Context pillar'], ['eval', 'Evaluation pillar']]
  };
  function page() { return location.pathname.split('/').pop().replace(/\.html$/, ''); }
  function render() {
    var host = document.getElementById('portal-related'), list = R[page()];
    if (!host || !list) return;
    host.className = 'ds-related';
    host.innerHTML = '<h2>Related in this portal</h2><ul>' + list.map(function (r) {
      var p = P[r[0]]; return '<li><a href="' + p[1] + '">' + p[0] + '<small>' + r[1] + '</small></a></li>';
    }).join('') + '</ul>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
