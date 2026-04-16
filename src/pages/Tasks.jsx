import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Tasks() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [gratidao, setGratidao] = useState('');
  const [listaGratidao, setListaGratidao] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    carregarTarefas();
    const gratidaoSalva = JSON.parse(localStorage.getItem('gratidao') || '[]');
    setListaGratidao(gratidaoSalva);
  }, []);

  const carregarTarefas = async () => {
    try {
      const response = await api.get('/api/tasks');
      setTarefas(response.data);
    } catch {
      navigate('/');
    }
  };

  const criarTarefa = async () => {
    if (!titulo) return;
    await api.post('/api/tasks', { title: titulo, description: descricao, status: 'TODO' });
    setTitulo('');
    setDescricao('');
    carregarTarefas();
  };

  const deletarTarefa = async (id) => {
    await api.delete(`/api/tasks/${id}`);
    carregarTarefas();
  };

  const atualizarStatus = async (tarefa) => {
    const novoStatus = tarefa.status === 'TODO' ? 'DONE' : 'TODO';
    await api.put(`/api/tasks/${tarefa.id}`, { ...tarefa, status: novoStatus });
    carregarTarefas();
  };

  const adicionarGratidao = () => {
    if (!gratidao) return;
    const nova = { texto: gratidao, data: new Date().toLocaleDateString('pt-BR') };
    const atualizada = [nova, ...listaGratidao];
    setListaGratidao(atualizada);
    localStorage.setItem('gratidao', JSON.stringify(atualizada));
    setGratidao('');
  };

  const sair = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 20px' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '26px', color: '#a855f7' }}>Minhas Tarefas</h1>
        <button onClick={sair} style={{ background: '#2a2a3e', color: '#888', padding: '8px 16px' }}>
          Sair
        </button>
      </div>

      {/* Adicionar tarefa */}
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #3a3a5c',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
      }}>
        <input
          placeholder="Título da tarefa"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          style={{ flex: 1, minWidth: '150px' }}
        />
        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          style={{ flex: 2, minWidth: '150px' }}
        />
        <button
          onClick={criarTarefa}
          style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff' }}
        >
          + Adicionar
        </button>
      </div>

      {/* Lista de tarefas */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '40px' }}>
        {tarefas.length === 0 && (
          <p style={{ color: '#555', textAlign: 'center', padding: '20px' }}>Nenhuma tarefa ainda. Adicione uma! 🚀</p>
        )}
        {tarefas.map((tarefa) => (
          <div key={tarefa.id} style={{
            background: '#1a1a2e',
            border: `1px solid ${tarefa.status === 'DONE' ? '#16a34a' : '#3a3a5c'}`,
            borderRadius: '10px',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}>
            <span style={{
              flex: 1,
              textDecoration: tarefa.status === 'DONE' ? 'line-through' : 'none',
              color: tarefa.status === 'DONE' ? '#4ade80' : '#e0e0e0',
              fontSize: '15px',
            }}>
              <strong>{tarefa.title}</strong>
              {tarefa.description && <span style={{ color: '#888', fontSize: '13px' }}> — {tarefa.description}</span>}
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => atualizarStatus(tarefa)}
                style={{
                  background: tarefa.status === 'TODO' ? '#16a34a' : '#3a3a5c',
                  color: '#fff',
                  padding: '6px 12px',
                  fontSize: '13px',
                }}
              >
                {tarefa.status === 'TODO' ? '✓ Concluir' : '↩ Reabrir'}
              </button>
              <button
                onClick={() => deletarTarefa(tarefa.id)}
                style={{ background: '#7f1d1d', color: '#fca5a5', padding: '6px 12px', fontSize: '13px' }}
              >
                Deletar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Gratidão */}
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #3a3a5c',
        borderRadius: '12px',
        padding: '24px',
      }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px', color: '#a855f7' }}>🙏 Gratidão do dia</h2>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input
            placeholder="Pelo que você é grato hoje?"
            value={gratidao}
            onChange={(e) => setGratidao(e.target.value)}
            style={{ flex: 1 }}
          />
          <button
            onClick={adicionarGratidao}
            style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff' }}
          >
            Adicionar
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {listaGratidao.map((item, index) => (
            <div key={index} style={{
              background: '#12122a',
              borderLeft: '3px solid #7c3aed',
              borderRadius: '6px',
              padding: '10px 14px',
              fontSize: '14px',
              color: '#c4b5fd',
            }}>
              <span style={{ color: '#555', fontSize: '12px', marginRight: '8px' }}>{item.data}</span>
              {item.texto}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tasks;