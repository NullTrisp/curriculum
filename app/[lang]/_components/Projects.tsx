import React from 'react';

export default function Projects() {
    return (
        <section className="mb-24" id="projects">
            <div className="flex items-center gap-4 mb-8">
                <span className="material-symbols-outlined text-primary">deployed_code</span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Project_Directory</h3>
                <div className="flex-1 h-px bg-border-color"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="group border border-border-color bg-panel-bg/20 hover:bg-panel-bg/40 transition-all duration-300">
                    <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                        <span className="text-[10px] font-mono text-primary uppercase font-bold">System_ID: PX-001</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-border-color"></div>
                            <div className="w-2 h-2 rounded-full bg-border-color"></div>
                        </div>
                    </div>
                    <div className="p-6">
                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Quantum_Dashboard</h4>
                        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                            A real-time analytics engine processing 10k events/sec. Features complex data visualization modules built with D3.js and WebGL.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">REACT.JS</span>
                            <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">REDIS</span>
                            <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">WASM</span>
                        </div>
                    </div>
                </div>
                <div className="group border border-border-color bg-panel-bg/20 hover:bg-panel-bg/40 transition-all duration-300">
                    <div className="flex justify-between items-center p-3 border-b border-border-color bg-panel-bg/50">
                        <span className="text-[10px] font-mono text-primary uppercase font-bold">System_ID: PX-002</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-border-color"></div>
                            <div className="w-2 h-2 rounded-full bg-border-color"></div>
                        </div>
                    </div>
                    <div className="p-6">
                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Vault_Guardian</h4>
                        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                            End-to-end encrypted file storage system leveraging IPFS. Implements AES-256 encryption for secure enterprise data transfer.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">GOLANG</span>
                            <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">IPFS</span>
                            <span className="px-2 py-1 text-[10px] font-mono border border-border-color text-text-muted bg-mainframe-bg">RUST</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
