import React from 'react'
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';

// control is responsible to takes each of it's state from component to form
export default function RTE({name, control, label, defaultValue =""}) {
  return (
    <div className='w-full'>
        {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

        <Controller name={name || "content"} control={control} 
        render = {({field: {onChange}}) => ( 
            <Editor initialValue={defaultValue} apiKey='sszgb59dultepcj8th0mf7ld38vmp4y57yowcrqrro76xlge' init={{
                initialValue: defaultValue,
                height: 500,
                width: 800,
                menubar: true,
                plugins: [
                    "image","advlist","autolink","lists","link","charmap","preview","anchor",
                    "searchreplace","visualblocks","code","fullscreen",
                    "insertdatetime","media","table","code","wordcount","help",
                ],
                toolbar: 'undo redo | formatselect bold italic underline | \ alignleft aligncenter alignright alignjustify | \  bullist numlist outdent indent | removeformat | help',
                content_style: 'body { font-family: Helvetica, Arial, sans-serif; font-size:14px }'
            }}
            onEditorChange={onChange}
            />
        )}
        />
    </div>
  )
}


