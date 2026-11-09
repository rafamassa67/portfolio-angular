### Aula 23: a API cria, altera e apaga

A API em uso é a de `api-node/`. Os arquivos `api/*.php` e `conexao.php` ficam no
repositório como histórico do 2º trimestre.

    curl -i -X POST http://localhost:3000/api/projetos -H "Content-Type: application/json" -d '{"nome":"Projeto de teste","ano":2026}'
    curl -i -X PUT http://localhost:3000/api/projetos/14 -H "Content-Type: application/json" -d '{"nome":"Projeto de teste (editado)","ano":2026}'
    curl -i -X DELETE http://localhost:3000/api/projetos/14