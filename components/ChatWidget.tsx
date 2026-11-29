import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import { MainContainer, ChatContainer, MessageList, Avatar as AvatarChat, Message, MessageInput, Sidebar, Conversation, ConversationHeader, ConversationList, EllipsisButton, MessageSeparator, Search, TypingIndicator, VideoCallButton, VoiceCallButton } from '@chatscope/chat-ui-kit-react';
import { Sidebar as ChatSideBar } from 'primereact/sidebar';
import { KeyboardEventHandler, useEffect, useRef, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { RealtimeChannel } from '@supabase/supabase-js';
import useSWR from 'swr';
import { CasesComments } from '@/types/schema';
import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';

export const ChatWidget = (props: any) => {
    const supabase = createClient();
    const { data: cases_comments, isLoading, error, mutate } = useSWR('/chat/cases_comments_notifs', async () => {
        const { data, error } = await supabase.from("cases_comments").select(
            `*,user_info:user(*),case:case_id(PopupProth,PopupPrat)`
        ).order('created_at', { ascending: false })
        // eslint-disable-next-line no-console
        console.log("cases_comments", data);
        if (!error) {
            let tmp: number[] = [];
            data.forEach((comment) => { if (!tmp.includes(comment.case_id)) tmp.push(comment.case_id) })
            setCases(tmp)
            setMessages(data)
            return data;
        }
        else return []

    })
    const { visible, setVisible } = props
    const [conversation, setConversation] = useState<object>({});
    const [message, setMessage] = useState<string>("");
    const [user, setUser] = useState<string>("Jane");
    const [cases, setCases] = useState<number[]>([]);
    const [messages, setMessages] = useState<CasesComments[]>([])
   
    const channel = useRef<RealtimeChannel | null>(null);
    const onSend = async (innerHtml: string, textContent: string, innerText: string, nodes: NodeList) => {
        // if (!channel.current || message.trim().length === 0) return;
        // channel.current.send({
        //     type: "broadcast",
        //     event: "message",
        //     payload: { message: { message, user } },
        // });
        setMessage("");
        console.log("ChatWidget")
        const { data, error } = await supabase.from('cases_comments').insert(
            {
                case_id: conversation.case_id,
                comment: textContent,

            }
        ).select("*,user_info:user(first_name,last_name)")
        if (data) {
            // mutate()
            setMessages([...messages, ...data])
            setConversation({
                case_id: conversation.case_id, messages: [
                    ...messages?.filter((comment) => comment.case_id === conversation.case_id)
                ]
            })
        }
    }
    useEffect(() => {
        // if (!channel.current) {


        //     channel.current = supabase.channel("chat-room", {
        //         config: {
        //             broadcast: {
        //                 self: true,
        //             },
        //         },
        //     });

        //     channel.current
        //         .on("broadcast", { event: "message" }, ({ payload }) => {
        //             setMessages((prev) => [...prev, payload.message]);
        //         })
        //         .subscribe();
        // }
        // setConversation({
        //     case_id: conversation.case_id, messages: [
        //         ...messages?.filter((comment)=> comment.case_id === conversation.case_id)
        //     ]
        // })
        return () => {
            channel.current?.unsubscribe();
            channel.current = null;
        };
    }, [messages]);
    console.log("9999999999999999999999999999999999",props, cases)
    return <ChatSideBar pt={{
        content:{
            className :'p-0'
        }
    }} header={<div className='flex w-full align-items-center justify-content-between pr-4'><h5 className='m-0'>Commentaires/Messages</h5><Button severity="success" rounded icon='pi pi-plus'></Button ></div>} visible={visible} onHide={() => setVisible()} className='w-7' >
        <MainContainer
            responsive
            
        >
            <Sidebar
                position="left"
            >
                <Search placeholder="Recherche..." />
                <ConversationList loading={isLoading} >
                    {cases?.map((case_id: number) => <Conversation
                        key={`conversation_${case_id}`}
                        onClick={() => {
                            //TODO update PopupProth & PopupPrat
                            // if (row.original.status === 'Nouveau' && supaSession?.user.app_metadata.role.includes('prothesiste')) {
                            //     await supabase.from('cases').update({ status: 'En cours' }).eq('id', row.original.id);
                            //     await mutate('/test00/cases');
                  
                            //   }
                            setConversation({
                                case_id: case_id, messages: [
                                    ...messages?.filter((comment) => comment.case_id === case_id)
                                ]
                            })
                        }}
                        lastActivityTime ={`${new Date(messages?.filter((comment) => comment.case_id === case_id)[0]?.created_at).toLocaleString('fr')}`}
                        info={`${messages?.filter((comment) => comment.case_id === case_id)[0]?.comment}`}
                        lastSenderName={`${messages?.filter((comment) => comment.case_id === case_id)[0]?.user_info?.last_name} ${messages?.filter((comment) => comment.case_id === case_id)[0]?.user_info?.first_name}`}
                        name={<b>Cas n° {case_id}</b>}
                        active={case_id === conversation?.case_id}
                    >
                        <AvatarChat
                            className='border-2 border-solid border-primary'
                            name={`Cas n° ${case_id}`}
                            src="/layout/images/tooth.png"
                            size='sm'
                            status={messages?.find((comment) => comment?.case?.PopupProth === 1 && comment.case_id === case_id) ? 'dnd' :undefined}
                        />
                        {/* <Avatar  label={`${case_id}`} size="xlarge" shape="circle" /> */}
                    </Conversation>)}
                </ConversationList>
            </Sidebar>
            <ChatContainer>
                {
                    // conversation.messages ?
                        <ConversationHeader>
                            <ConversationHeader.Back />
                            <AvatarChat
                                name="Zoe"
                                src="/images/plaque.png"
                            />
                            <ConversationHeader.Content
                                userName={`Cas n° ${conversation.case_id}`}
                            />
                        </ConversationHeader> 
                        // : <div>Séléctionner un cas</div>
                }
                {
                    conversation.messages &&
                    <MessageList >
                        {conversation.messages.reverse()?.map((message: CasesComments, index: number) => <Message key={message.id}
                            model={{
                                direction: message.user_info?.clinic_id ? 'incoming' : 'outgoing',
                                message: message.comment!,
                                position: 'last',
                                sender: `${message.user_info?.last_name} ${message.user_info?.first_name}`,
                                sentTime: message.created_at
                            }}
                        >
                            <AvatarChat
                                name={message.user}
                                src="/images/user.png"
                            />
                            <Message.Footer sender={`${message.user_info?.last_name} ${message.user_info?.first_name}`} sentTime={new Date(message.created_at).toLocaleString('fr')} />
                        </Message>
                        )}
                    </MessageList>
                }
                {conversation.messages &&
                    <MessageInput
                        onChange={(innerHtml: string, textContent: string, innerText: string, nodes: NodeList) => console.log(innerHtml, innerText, textContent)}
                        placeholder="Taper un message ici" sendButton={false} onSend={(innerHtml: string, textContent: string, innerText: string, nodes: NodeList) => onSend(innerHtml, textContent, innerText, nodes)} />
                }
            </ChatContainer>
        </MainContainer>
    </ChatSideBar>
}

